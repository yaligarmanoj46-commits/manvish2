import { Star } from 'lucide-react';
import { useState } from 'react';

interface StarRatingProps {
  onSubmit: (rating: number) => void;
  disabled?: boolean;
}

const StarRating = ({ onSubmit, disabled }: StarRatingProps) => {
  const [selected, setSelected] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected > 0 && !submitted) {
      onSubmit(selected);
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            disabled={disabled || submitted}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setSelected(star)}
            className="p-1 transition-transform active:scale-90 disabled:opacity-50"
          >
            <Star
              size={28}
              className={`transition-all duration-200 ${
                star <= (hover || selected)
                  ? 'fill-foreground text-foreground animate-star-pop'
                  : 'text-muted-foreground'
              }`}
            />
          </button>
        ))}
      </div>
      {!submitted ? (
        <button
          onClick={handleSubmit}
          disabled={selected === 0 || disabled}
          className="rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
        >
          Submit Review
        </button>
      ) : (
        <p className="text-sm text-muted-foreground">Thanks for your review!</p>
      )}
    </div>
  );
};

export default StarRating;
