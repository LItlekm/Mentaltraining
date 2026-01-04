import { motion } from 'framer-motion';
import { Trophy, Target, Clock, RotateCcw, Home } from 'lucide-react';
import type { StroopGameMode } from '../../../types';
import { STROOP_GAME_MODES } from '../../../constants';
import { Button } from '../../../components/ui';

interface StroopResultProps {
  mode: StroopGameMode;
  score: number;
  errors: number;
  averageReactionTime: number;
  bestScore: number | null;
  onRestart: () => void;
  onBackToHome: () => void;
}

export function StroopResult({
  mode,
  score,
  errors,
  averageReactionTime,
  bestScore,
  onRestart,
  onBackToHome,
}: StroopResultProps) {
  const totalRounds = score + errors;
  const accuracy = totalRounds > 0 ? Math.round((score / totalRounds) * 100) : 0;
  const isNewRecord = bestScore === null || score > bestScore;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-6"
    >
      {/* 标题 */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">训练完成</h2>
        <p className="text-slate-500 mt-1">{STROOP_GAME_MODES[mode].name}</p>
      </div>

      {/* 新记录标识 */}
      {isNewRecord && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full"
        >
          <Trophy size={20} />
          <span className="font-medium">新纪录!</span>
        </motion.div>
      )}

      {/* 统计数据 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-blue-50 rounded-xl">
          <div className="flex items-center justify-center gap-2 text-blue-600 mb-1">
            <Target size={18} />
            <span className="text-sm">正确数</span>
          </div>
          <div className="text-3xl font-bold text-blue-700">{score}</div>
        </div>

        <div className="p-4 bg-slate-50 rounded-xl">
          <div className="flex items-center justify-center gap-2 text-slate-600 mb-1">
            <span className="text-sm">准确率</span>
          </div>
          <div className="text-3xl font-bold text-slate-700">{accuracy}%</div>
        </div>

        <div className="p-4 bg-green-50 rounded-xl">
          <div className="flex items-center justify-center gap-2 text-green-600 mb-1">
            <Clock size={18} />
            <span className="text-sm">平均反应</span>
          </div>
          <div className="text-2xl font-bold text-green-700">
            {averageReactionTime}ms
          </div>
        </div>

        <div className="p-4 bg-red-50 rounded-xl">
          <div className="flex items-center justify-center gap-2 text-red-600 mb-1">
            <span className="text-sm">错误数</span>
          </div>
          <div className="text-3xl font-bold text-red-700">{errors}</div>
        </div>
      </div>

      {/* 历史最佳 */}
      {bestScore !== null && !isNewRecord && (
        <div className="text-sm text-slate-500">
          历史最佳: {bestScore} 分
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-3 justify-center pt-4">
        <Button
          variant="outline"
          leftIcon={<Home size={18} />}
          onClick={onBackToHome}
        >
          返回首页
        </Button>
        <Button
          leftIcon={<RotateCcw size={18} />}
          onClick={onRestart}
        >
          再来一次
        </Button>
      </div>
    </motion.div>
  );
}
