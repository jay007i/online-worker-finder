import { Star as StarIcon, StarHalf } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

export default function StarRating({ rating, size = 16, interactive = false, onChange }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  if (interactive) {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            onClick={() => onChange?.(star)}
            className="hover:scale-110 transition-transform"
          >
            <StarIcon
              size={size + 4}
              className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
            />
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: fullStars }).map((_, i) => (
        <StarIcon key={`f${i}`} size={size} className="fill-yellow-400 text-yellow-400" />
      ))}
      {hasHalf && <StarHalf size={size} className="fill-yellow-400 text-yellow-400" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <StarIcon key={`e${i}`} size={size} className="text-gray-300" />
      ))}
    </div>
  );
}
