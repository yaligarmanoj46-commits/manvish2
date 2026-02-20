import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { Movie } from '@/types/novel';

interface MovieCardProps {
  movie: Movie;
  index: number;
}

const MovieCard = ({ movie, index }: MovieCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      className="group animate-fade-in rounded-2xl bg-card shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 overflow-hidden border border-border/50"
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
    >
      <div className="aspect-square overflow-hidden bg-secondary">
        {movie.coverPhoto ? (
          <img
            src={movie.coverPhoto}
            alt={movie.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-accent">
            <BookOpen size={40} className="text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="p-3.5">
        <h3 className="text-[15px] font-bold leading-tight tracking-tight line-clamp-1">{movie.name}</h3>
        <p className="mt-0.5 text-xs text-muted-foreground">{movie.writer}</p>
        <p className="mt-0.5 text-[11px] text-muted-foreground font-medium">
          {movie.chapters.length} {movie.chapters.length === 1 ? 'Chapter' : 'Chapters'}
        </p>
        <button
          onClick={() => navigate(`/movie/${movie.id}/chapters`)}
          className="mt-2.5 w-full rounded-lg bg-primary py-2 text-xs font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.97]"
        >
          <span className="flex items-center justify-center gap-1.5">
            <BookOpen size={12} />
            Read Chapters
          </span>
        </button>
      </div>
    </div>
  );
};

export default MovieCard;
