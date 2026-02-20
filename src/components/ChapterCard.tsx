import { format } from 'date-fns';
import { Chapter } from '@/types/novel';

interface ChapterCardProps {
  chapter: Chapter;
  index: number;
  onClick: () => void;
}

const ChapterCard = ({ chapter, index, onClick }: ChapterCardProps) => {
  const avgRating = chapter.ratings.length > 0
    ? (chapter.ratings.reduce((a, b) => a + b, 0) / chapter.ratings.length).toFixed(1)
    : null;

  return (
    <button
      onClick={onClick}
      className="w-full animate-fade-in rounded-xl border border-border bg-card p-4 text-left shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5 active:scale-[0.99]"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold leading-tight tracking-tight truncate">{chapter.title}</h4>
          <p className="mt-1 text-xs text-muted-foreground">
            {format(new Date(chapter.releasedDate), 'MMM dd, yyyy')}
          </p>
        </div>
        {avgRating && (
          <span className="shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
            ★ {avgRating}
          </span>
        )}
      </div>
    </button>
  );
};

export default ChapterCard;
