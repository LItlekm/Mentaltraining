import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Target, Flame, Palette, Grid3X3 } from 'lucide-react';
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none">
          <CardContent className="py-8">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">
                你好，{settings.nickname}
              </h1>
              <p className="text-blue-100">
                今天是训练的好日子，开始提升专注力吧！
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Grid3X3 size={20} />}
                onClick={handleStartTraining}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                舒尔特表
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Palette size={20} />}
                onClick={() => navigate('/stroop')}
                className="bg-white/90 text-purple-600 hover:bg-white"
              >
                Stroop训练
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {plan.todayCount}/{plan.dailyGoal}
                </div>
                <div className="text-sm text-slate-500">今日训练</div>
              </div>
            </CardContent>
            {/* 进度条 */}
            <div className="px-6 pb-4">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${todayProgress}%` }}
                />
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
                  {plan.streak}
                </div>
                <div className="text-sm text-slate-500">连续天数</div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card hover>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-800">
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              最佳成绩
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {([3, 4, 5, 6, 7] as GridSize[]).map((s) => {
                const best = getBestTime('number', s);
                return (
                  <div
                    key={s}
                    className="text-center p-3 bg-slate-50 rounded-xl"
                  >
                    <div className="text-sm text-slate-500 mb-1">
                      {s}×{s}
                    </div>
                    <div className="font-bold text-slate-800 font-mono">
                      {best ? formatTime(best) : '--'}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 最近训练 */}
      {recentRecords.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                最近训练
              </h2>
              <div className="space-y-2">
                {recentRecords.map((record) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-slate-600">
                        {record.size}²
                      </div>
                      <div>
                        <div className="font-medium text-slate-800">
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
                      <div className="font-bold text-slate-800 font-mono">
                        {formatTime(record.duration)}
                      </div>
                      {record.errors > 0 && (
                        <div className="text-xs text-red-500">
                          {record.errors} 错误
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
