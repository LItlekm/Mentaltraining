import { motion } from 'framer-motion';
import { Trophy, Clock, Target, RefreshCw, Home, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui';
import { formatTime } from '../../../utils';
import type { TrainingMode, GridSize } from '../../../types';
import { TRAINING_MODES, GRID_SIZES } from '../../../constants';

interface ResultDisplayProps {
  duration: number;
  errors: number;
  mode: TrainingMode;
  size: GridSize;
  isNewRecord: boolean;
  bestTime: number | null;
  onRestart: () => void;
  onBackToHome: () => void;
}

export function ResultDisplay({
  duration,
  errors,
  mode,
  size,
  isNewRecord,
  bestTime,
  onRestart,
  onBackToHome,
}: ResultDisplayProps) {
  const totalCells = size * size;
  const accuracy = Math.round(((totalCells - errors) / totalCells) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      {/* 新记录提示 */}
      {isNewRecord && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-400 rounded-full border border-amber-500/30 shadow-lg shadow-amber-500/20"
        >
          <Sparkles size={20} />
          <span className="font-semibold">新纪录!</span>
          <Trophy size={18} />
        </motion.div>
      )}

      {/* 完成时间 */}
      <div>
        <div className="text-5xl font-bold text-white font-mono">
          {formatTime(duration)}
        </div>
        <div className="text-slate-400 mt-2">
          {TRAINING_MODES[mode].name} · {GRID_SIZES[size].name}
        </div>
      </div>

      {/* 统计数据 */}
      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-4"
        >
          <Clock className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
          <div className="text-lg font-bold text-indigo-300 font-mono">
            {formatTime(duration)}
          </div>
          <div className="text-xs text-slate-500">用时</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4"
        >
          <Target className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
          <div className="text-lg font-bold text-emerald-300 font-mono">{accuracy}%</div>
          <div className="text-xs text-slate-500">准确率</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4"
        >
          <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-2" />
          <div className="text-lg font-bold text-amber-300 font-mono">
            {bestTime ? formatTime(bestTime) : '--'}
          </div>
          <div className="text-xs text-slate-500">最佳</div>
        </motion.div>
      </div>

      {/* 错误次数 */}
      {errors > 0 && (
        <div className="text-slate-500">
          错误点击: <span className="text-rose-400 font-medium font-mono">{errors}</span> 次
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-3 justify-center pt-2">
        <Button
          variant="secondary"
          leftIcon={<Home size={18} />}
          onClick={onBackToHome}
        >
          返回首页
        </Button>
        <Button leftIcon={<RefreshCw size={18} />} onClick={onRestart}>
          再来一次
        </Button>
      </div>
    </motion.div>
  );
}
