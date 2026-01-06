import { motion } from 'framer-motion';
import type { TrainingMode, GridSize, DifficultyOptions } from '../../../types';
import { TRAINING_MODES, GRID_SIZES } from '../../../constants';

interface ModeSelectorProps {
  mode: TrainingMode;
  size: GridSize;
  difficultyOptions: DifficultyOptions;
  onModeChange: (mode: TrainingMode) => void;
  onSizeChange: (size: GridSize) => void;
  onDifficultyChange: (options: Partial<DifficultyOptions>) => void;
}

export function ModeSelector({
  mode,
  size,
  difficultyOptions,
  onModeChange,
  onSizeChange,
  onDifficultyChange,
}: ModeSelectorProps) {
  return (
    <div className="space-y-6">
      {/* 模式选择 */}
      <div>
        <h3 className="text-sm font-medium text-slate-400 mb-3">训练模式</h3>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(TRAINING_MODES) as TrainingMode[]).map((m) => (
            <button
              key={m}
              onClick={() => onModeChange(m)}
              className={`
                relative p-3 rounded-xl text-left transition-all
                ${
                  mode === m
                    ? 'bg-indigo-500/20 border border-indigo-500/50 shadow-lg shadow-indigo-500/10'
                    : 'bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10'
                }
              `}
            >
              <div className={`font-medium ${mode === m ? 'text-indigo-300' : 'text-slate-200'}`}>
                {TRAINING_MODES[m].name}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {TRAINING_MODES[m].description}
              </div>
              {mode === m && (
                <motion.div
                  layoutId="mode-indicator"
                  className="absolute top-2 right-2 w-2 h-2 bg-indigo-400 rounded-full shadow-lg shadow-indigo-400/50"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 难度选择 */}
      <div>
        <h3 className="text-sm font-medium text-slate-400 mb-3">难度等级</h3>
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
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/10'
                  }
                `}
              >
                <div className="font-bold font-mono">{s}×{s}</div>
                <div className="text-xs mt-1 opacity-80">
                  {GRID_SIZES[sizeNum].cells}格
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 增强难度选项 - 数字/字母/颜色干扰模式 */}
      {(mode === 'number' || mode === 'letter' || mode === 'stroop') && (
        <div>
          <h3 className="text-sm font-medium text-slate-400 mb-3">增强难度</h3>
          <div className="space-y-3">
            {/* 随机颜色开关 - 仅数字和字母模式 */}
            {(mode === 'number' || mode === 'letter') && (
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <div className="font-medium text-slate-200">随机颜色</div>
                  <div className="text-xs text-slate-500">每个{mode === 'number' ? '数字' : '字母'}显示不同颜色</div>
                </div>
                <button
                  onClick={() => onDifficultyChange({ randomColors: !difficultyOptions.randomColors })}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    difficultyOptions.randomColors ? 'bg-indigo-500' : 'bg-white/10'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
                    animate={{ left: difficultyOptions.randomColors ? 26 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            )}

            {/* 隐藏点击状态开关 - 所有支持的模式 */}
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
              <div>
                <div className="font-medium text-slate-200">隐藏已点击</div>
                <div className="text-xs text-slate-500">点击后格子样式不变，需要记忆</div>
              </div>
              <button
                onClick={() => onDifficultyChange({ hideClickedState: !difficultyOptions.hideClickedState })}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  difficultyOptions.hideClickedState ? 'bg-indigo-500' : 'bg-white/10'
                }`}
              >
                <motion.div
                  className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
                  animate={{ left: difficultyOptions.hideClickedState ? 26 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
