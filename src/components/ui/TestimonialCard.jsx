import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import StarRating from '../ui/StarRating';

export default function TestimonialCard({ testimonial, index }) {
  return (
    <AnimatedSection delay={index * 0.1}>
      <div className="glass-hover p-6 h-full flex flex-col">
        {/* Quote Icon */}
        <Quote size={28} className="text-indigo-500/30 mb-4 shrink-0" />

        {/* Rating */}
        <StarRating rating={testimonial.rating} className="mb-3" />

        {/* Quote Text */}
        <p className="text-white/80 text-sm leading-relaxed mb-6 flex-1">
          &ldquo;{testimonial.quote}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-3 pt-4 border-t border-white/5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
            {testimonial.author[0]}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium text-sm truncate">
              {testimonial.author}
            </p>
            <p className="text-white/40 text-xs truncate">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
