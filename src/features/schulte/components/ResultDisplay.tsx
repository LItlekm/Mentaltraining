import { motion } from 'framer-motion';
import { Trophy, Clock, Target, RefreshCw, Home } from 'lucide-react';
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
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full"
        >
          <Trophy className="w-5 h-5" />
          <span className="font-bold">新纪录!</span>
        </motion.div>
      )}

      {/* 完成时间 */}
      <div>
        <div className="text-5xl font-bold text-slate-800 font-mono">
          {formatTime(duration)}
        </div>
        <div className="text-slate-500 mt-2">
          {TRAINING_MODES[mode].name} · {GRID_SIZES[size].name}
        </div>
      </div>

      {/* 统计数据 */}
      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <div className="bg-slate-50 rounded-xl p-4">
          <Clock className="w-6 h-6 text-blue-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-slate-800">
            {formatTime(duration)}
          </div>
          <div className="text-xs text-slate-500">用时</div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4">
          <Target className="w-6 h-6 text-green-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-slate-800">{accuracy}%</div>
          <div className="text-xs text-slate-500">准确率</div>
        </div>

        <div className="bg-slate-50 rounded-xl p-4">
          <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
          <div className="text-lg font-bold text-slate-800">
            {bestTime ? formatTime(bestTime) : '--'}
          </div>
          <div className="text-xs text-slate-500">最佳</div>
        </div>
      </div>

      {/* 错误次数 */}
      {errors > 0 && (
        <div className="text-slate-500">
          错误点击: <span className="text-red-500 font-medium">{errors}</span> 次
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-3 justify-center">
        <Button
          variant="outline"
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
