import { Quote } from 'lucide-react';
import StarRating from '../ui/StarRating';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="dossier-card-hover p-5 h-full flex flex-col">
      <Quote size={20} className="text-brass-600/30 mb-3 shrink-0" />
      <StarRating rating={testimonial.rating} className="mb-2" />
      <p className="text-ink-400 text-sm leading-relaxed mb-5 flex-1">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="flex items-center gap-3 pt-4 border-t border-ink-900">
        <div className="w-8 h-8 border border-brass-600/30 flex items-center justify-center text-brass-500 font-mono text-xs shrink-0">
          {testimonial.author[0]}
        </div>
        <div className="min-w-0">
          <p className="text-ink-300 font-medium text-xs truncate">{testimonial.author}</p>
          <p className="text-ink-600 text-[11px] truncate">{testimonial.role}, {testimonial.company}</p>
        </div>
      </div>
    </div>
  );
}
