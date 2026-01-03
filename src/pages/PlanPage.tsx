import { useState } from 'react';
import { motion } from 'framer-motion';
import { Target, Flame, Calendar, Edit3, Check } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { Button } from '../components/ui';
import { useUserStore, useRecordStore } from '../stores';

export function PlanPage() {
  const { plan, updatePlan } = useUserStore();
  const { getTodayRecords } = useRecordStore();
  const [isEditing, setIsEditing] = useState(false);
  const [goalInput, setGoalInput] = useState(String(plan.dailyGoal));

  const todayRecords = getTodayRecords();
  const progress = Math.min((plan.todayCount / plan.dailyGoal) * 100, 100);
  const isGoalReached = plan.todayCount >= plan.dailyGoal;

  const handleSaveGoal = () => {
    const newGoal = parseInt(goalInput, 10);
    if (newGoal > 0 && newGoal <= 50) {
      updatePlan({ dailyGoal: newGoal });
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-slate-800 mb-6">训练计划</h1>
      </motion.div>

      {/* 每日目标 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className={isGoalReached ? 'bg-green-50 border-green-200' : ''}>
          <CardContent className="py-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  isGoalReached ? 'bg-green-100' : 'bg-blue-100'
                }`}>
                  <Target className={`w-6 h-6 ${
                    isGoalReached ? 'text-green-600' : 'text-blue-600'
                  }`} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    每日目标
                  </h2>
                  <p className="text-sm text-slate-500">
                    {isGoalReached ? '太棒了，今日目标已完成！' : '坚持每天训练，提升专注力'}
                  </p>
                </div>
              </div>

              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                >
                  <Edit3 size={18} />
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    className="w-16 px-3 py-2 border border-slate-200 rounded-lg text-center"
                  />
                  <button
                    onClick={handleSaveGoal}
                    className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                  >
                    <Check size={18} />
                  </button>
                </div>
              )}
            </div>

            {/* 进度 */}
            <div className="text-center mb-4">
              <div className="text-5xl font-bold text-slate-800">
                {plan.todayCount}
                <span className="text-2xl text-slate-400">/{plan.dailyGoal}</span>
              </div>
              <div className="text-sm text-slate-500 mt-1">今日完成</div>
            </div>

            {/* 进度条 */}
            <div className="h-4 bg-white rounded-full overflow-hidden shadow-inner">
              <motion.div
                className={`h-full ${isGoalReached ? 'bg-green-500' : 'bg-blue-500'}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 连续训练 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="w-8 h-8 text-orange-500" />
              </div>
              <div className="flex-1">
                <div className="text-3xl font-bold text-slate-800">
                  {plan.streak} <span className="text-lg font-normal text-slate-500">天</span>
                </div>
                <div className="text-slate-500">连续训练天数</div>
              </div>
            </div>

            {plan.streak > 0 && (
              <div className="mt-4 p-3 bg-orange-50 rounded-xl text-sm text-orange-700">
                {plan.streak >= 30
                  ? '了不起！你已经坚持训练超过一个月了！'
                  : plan.streak >= 7
                  ? '太棒了！连续一周的坚持，继续保持！'
                  : '很好的开始，继续保持每日训练！'}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>

      {/* 今日训练详情 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-slate-400" />
              <h2 className="text-lg font-semibold text-slate-800">
                今日训练记录
              </h2>
            </div>

            {todayRecords.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                今天还没有训练记录，现在就开始吧！
              </div>
            ) : (
              <div className="space-y-2">
                {todayRecords.map((record, index) => (
                  <div
                    key={record.id}
                    className="flex items-center justify-between py-3 px-4 bg-slate-50 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-sm font-bold text-slate-600">
                        {index + 1}
                      </div>
                      <div className="text-sm text-slate-600">
                        {record.size}×{record.size} {record.mode === 'number' ? '数字' : record.mode}
                      </div>
                    </div>
                    <div className="font-mono font-bold text-slate-800">
                      {Math.round(record.duration / 1000)}秒
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
