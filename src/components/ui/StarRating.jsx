import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, maxStars = 5, size = 14 }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }).map((_, i) => (
        <Star key={i} size={size} className={i < rating ? 'fill-brass-500 text-brass-500' : 'text-ink-900'} />
      ))}
    </div>
  );
}
