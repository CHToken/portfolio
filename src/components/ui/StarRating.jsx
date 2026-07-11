import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, maxStars = 5, size = 16 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < rating ? 'star fill-yellow-400 text-yellow-400' : 'text-white/20'}
        />
      ))}
    </div>
  );
}
