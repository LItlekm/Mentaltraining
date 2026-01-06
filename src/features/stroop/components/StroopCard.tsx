import { motion } from 'framer-motion';
import type { StroopQuestion } from '../../../types';

interface StroopCardProps {
  question: StroopQuestion;
}

export function StroopCard({ question }: StroopCardProps) {
  return (
    <motion.div
      key={question.word + question.textColor}
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="w-72 h-72 flex items-center justify-center glass-card relative overflow-hidden"
    >
      {/* 背景光晕 */}
      <div
        className="absolute inset-0 opacity-20 blur-3xl"
        style={{ backgroundColor: question.textColor }}
      />

      {/* 文字 */}
      <span
        className="text-8xl font-display select-none relative z-10"
        style={{
          color: question.textColor,
          textShadow: `0 0 40px ${question.textColor}80`,
        }}
      >
        {question.word}
      </span>
    </motion.div>
  );
}
