import { motion } from 'framer-motion';
import type { Cell, GridSize } from '../../../types';

interface SchulteGridProps {
  cells: Cell[];
  size: GridSize;
  currentIndex: number;
  onCellClick: (cell: Cell) => void;
  disabled?: boolean;
  hideClickedState?: boolean; // 是否隐藏点击后的状态变化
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
      className="inline-grid gap-1 p-2 bg-slate-100 rounded-xl"
      style={{
        gridTemplateColumns: `repeat(${size}, 1fr)`,
      }}
    >
      {cells.map((cell) => {
        const isClicked = cell.id < currentIndex;
        // 如果开启隐藏点击状态，则不显示已点击的视觉效果
        const showClickedStyle = isClicked && !hideClickedState;

        return (
          <motion.button
            key={cell.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => !disabled && !isClicked && onCellClick(cell)}
            disabled={disabled || isClicked}
            className={`
              ${getCellSize()}
              flex items-center justify-center
              font-bold rounded-lg
              transition-all duration-200
              select-none
              ${
                showClickedStyle
                  ? 'bg-green-100 text-green-400 cursor-default'
                  : 'bg-white shadow-sm hover:shadow-md hover:bg-slate-50 cursor-pointer active:bg-slate-100'
              }
              ${disabled ? 'cursor-not-allowed opacity-50' : ''}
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
