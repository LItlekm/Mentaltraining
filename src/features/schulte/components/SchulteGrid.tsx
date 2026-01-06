import { motion } from 'framer-motion';
import type { Cell, GridSize } from '../../../types';

interface SchulteGridProps {
  cells: Cell[];
  size: GridSize;
  currentIndex: number;
  onCellClick: (cell: Cell) => void;
  disabled?: boolean;
  hideClickedState?: boolean;
}

export function SchulteGrid({
  cells,
  size,
  currentIndex,
  onCellClick,
  disabled = false,
  hideClickedState = false,
}: SchulteGridProps) {
  // 根据网格大小计算单元格尺寸
  const getCellSize = () => {
    switch (size) {
      case 3:
        return 'w-24 h-24 text-3xl';
      case 4:
        return 'w-20 h-20 text-2xl';
      case 5:
        return 'w-16 h-16 text-xl';
      case 6:
        return 'w-14 h-14 text-lg';
      case 7:
        return 'w-12 h-12 text-base';
      default:
        return 'w-16 h-16 text-xl';
    }
  };

  return (
    <div
      className="inline-grid gap-2 p-4 glass-card"
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
      }}
    >
      {cells.map((cell, index) => {
        const isClicked = cell.id < currentIndex;
        const showClickedStyle = isClicked && !hideClickedState;

        return (
          <motion.button
            key={cell.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.02, duration: 0.3 }}
            whileHover={
              !disabled && !isClicked
                ? {
                    scale: 1.05,
                    boxShadow: '0 0 25px rgba(99, 102, 241, 0.4)',
                    borderColor: 'rgba(99, 102, 241, 0.5)',
                  }
                : undefined
            }
            whileTap={!disabled && !isClicked ? { scale: 0.95 } : undefined}
            onClick={() => !disabled && !isClicked && onCellClick(cell)}
            disabled={disabled || isClicked}
            className={`
              ${getCellSize()}
              flex items-center justify-center
              font-bold rounded-xl
              transition-all duration-200
              select-none
              border
              ${
                showClickedStyle
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 cursor-default shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                  : `
                    bg-white/5 border-white/10 text-slate-100
                    hover:bg-indigo-500/20 hover:border-indigo-500/50
                    cursor-pointer
                  `
              }
              ${disabled ? 'cursor-not-allowed opacity-40' : ''}
              ${isClicked && hideClickedState ? 'cursor-default' : ''}
            `}
            style={{
              color: showClickedStyle ? undefined : cell.color,
              backgroundColor: showClickedStyle ? undefined : cell.backgroundColor,
            }}
          >
            {cell.value}
          </motion.button>
        );
      })}
    </div>
  );
}
