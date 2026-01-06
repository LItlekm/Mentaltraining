import { motion } from 'framer-motion';
import { Trophy, Target, Clock, RotateCcw, Home, Sparkles } from 'lucide-react';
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
        <h2 className="text-2xl font-display text-white">训练完成</h2>
        <p className="text-slate-400 mt-1">{STROOP_GAME_MODES[mode].name}</p>
      </div>

      {/* 新记录标识 */}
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

      {/* 统计数据 */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20"
        >
          <div className="flex items-center justify-center gap-2 text-indigo-400 mb-1">
            <Target size={18} />
            <span className="text-sm">正确数</span>
          </div>
          <div className="text-3xl font-mono font-bold text-indigo-300">{score}</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-4 rounded-xl bg-white/5 border border-white/10"
        >
          <div className="flex items-center justify-center gap-2 text-slate-400 mb-1">
            <span className="text-sm">准确率</span>
          </div>
          <div className="text-3xl font-mono font-bold text-slate-200">{accuracy}%</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20"
        >
          <div className="flex items-center justify-center gap-2 text-emerald-400 mb-1">
            <Clock size={18} />
            <span className="text-sm">平均反应</span>
          </div>
          <div className="text-2xl font-mono font-bold text-emerald-300">
            {averageReactionTime}<span className="text-lg">ms</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20"
        >
          <div className="flex items-center justify-center gap-2 text-rose-400 mb-1">
            <span className="text-sm">错误数</span>
          </div>
          <div className="text-3xl font-mono font-bold text-rose-300">{errors}</div>
        </motion.div>
      </div>

      {/* 历史最佳 */}
      {bestScore !== null && !isNewRecord && (
        <div className="text-sm text-slate-500">
          历史最佳: <span className="text-slate-400 font-mono">{bestScore}</span> 分
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex gap-3 justify-center pt-4">
        <Button
          variant="secondary"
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
