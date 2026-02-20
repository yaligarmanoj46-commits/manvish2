import { useNovel } from '@/context/NovelContext';
import MovieCard from '@/components/MovieCard';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Loader2 } from 'lucide-react';

const Index = () => {
  const { movies, loading } = useNovel();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-center px-4 py-5">
          <h1 className="text-2xl font-bold tracking-tighter font-heading">ManvishVerse</h1>
        </div>
      </header>

      <main className="px-4 py-6 pb-24">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-muted-foreground" size={24} />
          </div>
        ) : movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <BookOpen size={48} className="mb-4 text-muted-foreground" />
            <h2 className="text-lg font-semibold">No novels yet</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Novels will appear here once the admin adds them.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {movies.map((movie, i) => (
              <MovieCard key={movie.id} movie={movie} index={i} />
            ))}
          </div>
        )}
      </main>

      <footer className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/90 backdrop-blur-md">
        <div className="flex flex-col items-center gap-1 py-3">
          <button
            onClick={() => navigate('/admin')}
            className="text-xs font-medium tracking-widest uppercase text-muted-foreground transition-colors hover:text-foreground"
          >
            Manvish
          </button>
          <p className="text-[10px] text-muted-foreground">© 2026 ManvishVerse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
