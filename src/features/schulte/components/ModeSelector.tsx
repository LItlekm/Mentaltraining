import { motion } from 'framer-motion';
import type { TrainingMode, GridSize } from '../../../types';
import { TRAINING_MODES, GRID_SIZES } from '../../../constants';

interface ModeSelectorProps {
  mode: TrainingMode;
  size: GridSize;
  onModeChange: (mode: TrainingMode) => void;
  onSizeChange: (size: GridSize) => void;
}

export function ModeSelector({
  mode,
  size,
  onModeChange,
  onSizeChange,
}: ModeSelectorProps) {
  return (
    <div className="space-y-6">
      {/* 模式选择 */}
      <div>
        <h3 className="text-sm font-medium text-slate-600 mb-3">训练模式</h3>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(TRAINING_MODES) as TrainingMode[]).map((m) => (
            <button
              key={m}
              onClick={() => onModeChange(m)}
              className={`
                relative p-3 rounded-xl text-left transition-all
                ${
                  mode === m
                    ? 'bg-blue-50 border-2 border-blue-500'
                    : 'bg-white border-2 border-slate-100 hover:border-slate-200'
                }
              `}
            >
              <div className="font-medium text-slate-800">
                {TRAINING_MODES[m].name}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {TRAINING_MODES[m].description}
              </div>
              {mode === m && (
                <motion.div
                  layoutId="mode-indicator"
                  className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 难度选择 */}
      <div>
        <h3 className="text-sm font-medium text-slate-600 mb-3">难度等级</h3>
        <div className="flex gap-2">
          {(Object.keys(GRID_SIZES) as unknown as GridSize[]).map((s) => {
            const sizeNum = Number(s) as GridSize;
            return (
              <button
                key={s}
                onClick={() => onSizeChange(sizeNum)}
                className={`
                  flex-1 py-3 px-4 rounded-xl text-center transition-all
                  ${
                    size === sizeNum
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                      : 'bg-white text-slate-600 border-2 border-slate-100 hover:border-slate-200'
                  }
                `}
              >
                <div className="font-bold">{s}×{s}</div>
                <div className="text-xs mt-1 opacity-80">
                  {GRID_SIZES[sizeNum].cells}格
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
