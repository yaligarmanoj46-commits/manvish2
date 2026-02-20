import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Movie, Chapter } from '@/types/novel';

interface NovelContextType {
  movies: Movie[];
  loading: boolean;
  fetchMovies: () => Promise<void>;
  addMovie: (movie: { name: string; writer: string; coverFile?: File }) => Promise<void>;
  deleteMovie: (id: string) => void;
  addChapter: (movieId: string, chapter: { title: string; content: string; nextChapterDate?: string }) => Promise<void>;
  updateChapter: (movieId: string, chapterId: string, data: { title?: string; content?: string; nextChapterDate?: string }) => Promise<void>;
  deleteChapter: (movieId: string, chapterId: string) => void;
  addRating: (movieId: string, chapterId: string, rating: number) => void;
  isAdmin: boolean;
  user: any;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
}

const NovelContext = createContext<NovelContextType | null>(null);

export const NovelProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Auth state
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        // Check admin role
        const { data } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .eq('role', 'admin')
          .maybeSingle();
        setIsAdmin(!!data);
      } else {
        setIsAdmin(false);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id)
          .eq('role', 'admin')
          .maybeSingle()
          .then(({ data }) => setIsAdmin(!!data));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchMovies = useCallback(async () => {
    setLoading(true);
    const { data: moviesData } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (!moviesData) { setLoading(false); return; }

    // Fetch chapters and ratings for each movie
    const moviesWithChapters: Movie[] = await Promise.all(
      moviesData.map(async (m: any) => {
        const { data: chaptersData } = await supabase
          .from('chapters')
          .select('*')
          .eq('movie_id', m.id)
          .order('released_date', { ascending: true });

        const chapters: Chapter[] = await Promise.all(
          (chaptersData || []).map(async (c: any) => {
            const { data: ratingsData } = await supabase
              .from('ratings')
              .select('rating')
              .eq('chapter_id', c.id);
            return {
              id: c.id,
              title: c.title,
              content: c.content,
              releasedDate: c.released_date,
              nextChapterDate: c.next_chapter_date || undefined,
              ratings: (ratingsData || []).map((r: any) => r.rating),
            };
          })
        );

        return {
          id: m.id,
          name: m.name,
          writer: m.writer,
          coverPhoto: m.cover_photo || '',
          chapters,
          createdAt: m.created_at,
        };
      })
    );

    setMovies(moviesWithChapters);
    setLoading(false);
  }, []);

  useEffect(() => { fetchMovies(); }, [fetchMovies]);

  const addMovie = useCallback(async (movie: { name: string; writer: string; coverFile?: File }) => {
    let coverUrl = '';
    if (movie.coverFile) {
      const ext = movie.coverFile.name.split('.').pop();
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage.from('covers').upload(path, movie.coverFile);
      if (!error) {
        const { data } = supabase.storage.from('covers').getPublicUrl(path);
        coverUrl = data.publicUrl;
      }
    }
    await supabase.from('movies').insert({ name: movie.name, writer: movie.writer, cover_photo: coverUrl });
    await fetchMovies();
  }, [fetchMovies]);

  const deleteMovie = useCallback(async (id: string) => {
    await supabase.from('movies').delete().eq('id', id);
    await fetchMovies();
  }, [fetchMovies]);

  const addChapter = useCallback(async (movieId: string, chapter: { title: string; content: string; nextChapterDate?: string }) => {
    await supabase.from('chapters').insert({
      movie_id: movieId,
      title: chapter.title,
      content: chapter.content,
      next_chapter_date: chapter.nextChapterDate || null,
    });
    await fetchMovies();
  }, [fetchMovies]);

  const updateChapter = useCallback(async (movieId: string, chapterId: string, data: { title?: string; content?: string; nextChapterDate?: string }) => {
    const updateData: any = {};
    if (data.title !== undefined) updateData.title = data.title;
    if (data.content !== undefined) updateData.content = data.content;
    if (data.nextChapterDate !== undefined) updateData.next_chapter_date = data.nextChapterDate || null;
    await supabase.from('chapters').update(updateData).eq('id', chapterId);
    await fetchMovies();
  }, [fetchMovies]);

  const deleteChapter = useCallback(async (movieId: string, chapterId: string) => {
    await supabase.from('chapters').delete().eq('id', chapterId);
    await fetchMovies();
  }, [fetchMovies]);

  const addRating = useCallback(async (movieId: string, chapterId: string, rating: number) => {
    await supabase.from('ratings').insert({ movie_id: movieId, chapter_id: chapterId, rating });
    await fetchMovies();
  }, [fetchMovies]);

  const login = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return !error;
  }, []);

  const signup = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
    if (error) return { success: false, message: error.message };
    return { success: true, message: 'Check your email to confirm your account.' };
  }, []);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setIsAdmin(false);
    setUser(null);
  }, []);

  return (
    <NovelContext.Provider value={{ movies, loading, fetchMovies, addMovie, deleteMovie, addChapter, updateChapter, deleteChapter, addRating, isAdmin, user, login, signup, logout }}>
      {children}
    </NovelContext.Provider>
  );
};

export const useNovel = () => {
  const ctx = useContext(NovelContext);
  if (!ctx) throw new Error('useNovel must be used within NovelProvider');
  return ctx;
};
