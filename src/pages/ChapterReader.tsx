import { useParams, useNavigate } from 'react-router-dom';
import { useNovel } from '@/context/NovelContext';
import StarRating from '@/components/StarRating';
import { ArrowLeft, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ChapterReader = () => {
  const { id, chapterId } = useParams<{ id: string; chapterId: string }>();
  const navigate = useNavigate();
  const { movies, addRating } = useNovel();

  const movie = movies.find(m => m.id === id);
  const chapter = movie?.chapters.find(c => c.id === chapterId);

  if (!movie || !chapter) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Chapter not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="flex items-center gap-3 px-4 py-4">
          <button
            onClick={() => navigate(`/movie/${movie.id}/chapters`)}
            className="rounded-lg p-1.5 transition-colors hover:bg-secondary active:scale-95"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-base font-bold tracking-tight font-heading">{chapter.title}</h1>
            <p className="text-xs text-muted-foreground">{movie.name}</p>
          </div>
        </div>
      </header>

      <main className="px-5 py-6">
        <article
          className="font-reading text-base leading-[1.9] tracking-wide animate-fade-in"
          dangerouslySetInnerHTML={{ __html: chapter.content }}
        />

        {/* The End Section */}
        <div className="mt-16 mb-8 flex flex-col items-center gap-8">
          <div className="animate-the-end text-2xl font-bold tracking-[0.2em] font-heading">
            — The End —
          </div>

          {chapter.nextChapterDate && (
            <div className="animate-fade-in flex items-center gap-2 rounded-xl border border-border bg-secondary px-4 py-3 shadow-card" style={{ animationDelay: '0.5s' }}>
              <Calendar size={16} className="text-muted-foreground" />
              <span className="text-sm">
                Next chapter: <span className="font-semibold">{format(new Date(chapter.nextChapterDate), 'MMM dd, yyyy')}</span>
              </span>
            </div>
          )}

          <div className="animate-fade-in w-full max-w-xs" style={{ animationDelay: '0.8s' }}>
            <p className="mb-3 text-center text-sm text-muted-foreground">Rate this chapter</p>
            <StarRating onSubmit={(rating) => addRating(movie.id, chapter.id, rating)} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChapterReader;
