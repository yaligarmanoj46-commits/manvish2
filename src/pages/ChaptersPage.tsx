import { useParams, useNavigate } from 'react-router-dom';
import { useNovel } from '@/context/NovelContext';
import ChapterCard from '@/components/ChapterCard';
import { ArrowLeft, ArrowUpDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Chapter } from '@/types/novel';

type SortMode = 'newest' | 'oldest' | 'az' | 'za';

const ChaptersPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { movies } = useNovel();
  const [sortMode, setSortMode] = useState<SortMode>('newest');
  const [showSort, setShowSort] = useState(false);

  const movie = movies.find(m => m.id === id);

  const sortedChapters = useMemo(() => {
    if (!movie) return [];
    const chapters = [...movie.chapters];
    switch (sortMode) {
      case 'newest': return chapters.sort((a, b) => new Date(b.releasedDate).getTime() - new Date(a.releasedDate).getTime());
      case 'oldest': return chapters.sort((a, b) => new Date(a.releasedDate).getTime() - new Date(b.releasedDate).getTime());
      case 'az': return chapters.sort((a, b) => a.title.localeCompare(b.title));
      case 'za': return chapters.sort((a, b) => b.title.localeCompare(a.title));
      default: return chapters;
    }
  }, [movie, sortMode]);

  if (!movie) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Novel not found.</p>
      </div>
    );
  }

  const sortLabels: Record<SortMode, string> = {
    newest: 'Newest First',
    oldest: 'Oldest First',
    az: 'A → Z',
    za: 'Z → A',
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => navigate('/')} className="rounded-lg p-1.5 transition-colors hover:bg-secondary active:scale-95">
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold tracking-tight font-heading">{movie.name}</h1>
            <p className="text-xs text-muted-foreground">{movie.writer}</p>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowSort(!showSort)}
              className="rounded-lg border border-border p-2 transition-colors hover:bg-secondary"
            >
              <ArrowUpDown size={16} />
            </button>
            {showSort && (
              <div className="absolute right-0 top-full mt-2 w-40 animate-scale-in rounded-xl border border-border bg-card shadow-elevated z-20 overflow-hidden">
                {(Object.keys(sortLabels) as SortMode[]).map(mode => (
                  <button
                    key={mode}
                    onClick={() => { setSortMode(mode); setShowSort(false); }}
                    className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-secondary ${sortMode === mode ? 'font-semibold bg-secondary' : ''}`}
                  >
                    {sortLabels[mode]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="px-4 py-4 space-y-3">
        {sortedChapters.length === 0 ? (
          <p className="py-20 text-center text-sm text-muted-foreground">No chapters yet.</p>
        ) : (
          sortedChapters.map((chapter, i) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              index={i}
              onClick={() => navigate(`/movie/${movie.id}/chapter/${chapter.id}`)}
            />
          ))
        )}
      </main>
    </div>
  );
};

export default ChaptersPage;
