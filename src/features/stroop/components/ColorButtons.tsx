import { motion } from 'framer-motion';
import { STROOP_COLOR_OPTIONS } from '../../../constants';

interface ColorButtonsProps {
  onColorClick: (colorName: string) => void;
  disabled?: boolean;
}

export function ColorButtons({ onColorClick, disabled = false }: ColorButtonsProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      {STROOP_COLOR_OPTIONS.map((color, index) => (
        <motion.button
          key={color.name}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: index * 0.05, type: 'spring', stiffness: 300 }}
          whileHover={
            !disabled
              ? {
                  scale: 1.08,
                  y: -4,
                  boxShadow: `0 0 30px ${color.value}60`,
                }
              : undefined
          }
          whileTap={!disabled ? { scale: 0.95 } : undefined}
          onClick={() => !disabled && onColorClick(color.name)}
          disabled={disabled}
          className={`
            w-20 h-16 rounded-xl font-bold text-lg
            transition-all duration-200
            border border-white/10
            ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
          `}
          style={{
            backgroundColor: `${color.value}20`,
            color: color.value,
            boxShadow: `0 0 20px ${color.value}30, inset 0 0 20px ${color.value}10`,
          }}
        >
          {color.name}
        </motion.button>
      ))}
    </div>
  );
}
