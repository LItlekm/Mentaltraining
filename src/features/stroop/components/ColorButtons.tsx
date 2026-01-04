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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => !disabled && onColorClick(color.name)}
          disabled={disabled}
          className={`
            w-20 h-16 rounded-xl font-bold text-lg
            shadow-md transition-all duration-200
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0'}
          `}
          style={{
            backgroundColor: color.value,
            color: '#ffffff',
            textShadow: '0 1px 2px rgba(0,0,0,0.3)',
          }}
        >
          {color.name}
        </motion.button>
      ))}
    </div>
  );
}
