import { motion } from 'framer-motion';
import type { StroopQuestion } from '../../../types';

interface StroopCardProps {
  question: StroopQuestion;
}

export function StroopCard({ question }: StroopCardProps) {
  return (
    <motion.div
      key={question.word + question.textColor}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="w-64 h-64 flex items-center justify-center bg-white rounded-2xl shadow-lg"
    >
      <span
        className="text-7xl font-bold select-none"
        style={{ color: question.textColor }}
      >
        {question.word}
      </span>
    </motion.div>
  );
}
