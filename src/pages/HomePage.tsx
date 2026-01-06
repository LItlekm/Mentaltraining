import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Target, Flame, Palette, Grid3X3, Sparkles } from 'lucide-react';
import { Button, Card, CardContent } from '../components/ui';
import { useRecordStore, useUserStore } from '../stores';
import { formatTime } from '../utils';
import { TRAINING_MODES } from '../constants';
import type { GridSize } from '../types';

export function HomePage() {
  const navigate = useNavigate();
  const { records, getBestTime } = useRecordStore();
  const { settings, plan } = useUserStore();

  const recentRecords = records.slice(0, 5);
  const todayProgress = Math.min((plan.todayCount / plan.dailyGoal) * 100, 100);

  const handleStartTraining = () => {
    navigate('/train');
  };

  return (
    <div className="space-y-6">
      {/* 欢迎卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative overflow-hidden rounded-2xl">
          {/* 背景渐变光晕 */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-purple-600/20 to-pink-600/10" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-indigo-500/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />

          <Card className="relative border-indigo-500/20 bg-transparent backdrop-blur-xl">
            <CardContent className="py-8">
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span className="text-sm text-indigo-400 font-medium">专注力训练</span>
                </div>
                <h1 className="text-3xl font-display font-bold text-white mb-2">
                  你好，{settings.nickname}
                </h1>
                <p className="text-slate-400">
                  今天是训练的好日子，开始提升专注力吧！
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  size="lg"
                  leftIcon={<Grid3X3 size={20} />}
                  onClick={handleStartTraining}
                >
                  舒尔特表
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  leftIcon={<Palette size={20} />}
                  onClick={() => navigate('/stroop')}
                  className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                >
                  Stroop训练
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                <Target className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-white">
                  {plan.todayCount}/{plan.dailyGoal}
                </div>
                <div className="text-sm text-slate-500">今日训练</div>
              </div>
            </CardContent>
            {/* 进度条 */}
            <div className="px-6 pb-4">
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${todayProgress}%` }}
                  transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center border border-orange-500/30 shadow-lg shadow-orange-500/10">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-white">
                  {plan.streak}
                </div>
                <div className="text-sm text-slate-500">连续天数</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30 shadow-lg shadow-amber-500/10">
                <Trophy className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-white">
                  {records.length}
                </div>
                <div className="text-sm text-slate-500">总训练次数</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* 最佳成绩 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              最佳成绩
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {([3, 4, 5, 6, 7] as GridSize[]).map((s, index) => {
                const best = getBestTime('number', s);
                return (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    className="text-center p-4 bg-white/5 rounded-xl border border-white/10 hover:border-indigo-500/30 hover:bg-indigo-500/10 transition-all duration-200"
                  >
                    <div className="text-sm text-slate-500 mb-1">
                      {s}×{s}
                    </div>
                    <div className="font-bold text-white font-mono">
                      {best ? formatTime(best) : '--'}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 最近训练 */}
      {recentRecords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card>
            <CardContent>
              <h2 className="text-lg font-display font-semibold text-white mb-4">
                最近训练
              </h2>
              <div className="space-y-2">
                {recentRecords.map((record, index) => (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    className="flex items-center justify-between py-3 px-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center font-bold text-indigo-400 border border-indigo-500/30">
                        {record.size}²
                      </div>
                      <div>
                        <div className="font-medium text-slate-200">
                          {TRAINING_MODES[record.mode].name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {new Date(record.timestamp).toLocaleString('zh-CN', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-white font-mono">
                        {formatTime(record.duration)}
                      </div>
                      {record.errors > 0 && (
                        <div className="text-xs text-rose-400">
                          {record.errors} 错误
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
