import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { useRecordStore } from '../stores';
import { formatTime } from '../utils';
import { TRAINING_MODES } from '../constants';
import type { TrainingMode, GridSize } from '../types';

export function RankingPage() {
  const { records } = useRecordStore();
  const [selectedMode, setSelectedMode] = useState<TrainingMode>('number');
  const [selectedSize, setSelectedSize] = useState<GridSize>(5);

  const rankings = useMemo(() => {
    return records
      .filter((r) => r.mode === selectedMode && r.size === selectedSize && r.completed)
      .sort((a, b) => a.duration - b.duration)
      .slice(0, 10);
  }, [records, selectedMode, selectedSize]);

  const getMedalColor = (index: number) => {
    switch (index) {
      case 0:
        return 'text-yellow-500';
      case 1:
        return 'text-slate-400';
      case 2:
        return 'text-orange-400';
      default:
        return 'text-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-display font-bold text-white mb-6">排行榜</h1>
      </motion.div>

      {/* 筛选器 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="space-y-4">
              {/* 模式选择 */}
              <div>
                <div className="text-sm font-medium text-slate-400 mb-2">
                  训练模式
                </div>
                <div className="flex gap-2 flex-wrap">
                  {(Object.keys(TRAINING_MODES) as TrainingMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSelectedMode(mode)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedMode === mode
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      {TRAINING_MODES[mode].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 难度选择 */}
              <div>
                <div className="text-sm font-medium text-slate-400 mb-2">
                  难度等级
                </div>
                <div className="flex gap-2">
                  {([3, 4, 5, 6, 7] as GridSize[]).map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium font-mono transition-all ${
                        selectedSize === size
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      {size}×{size}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 排行榜列表 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-display font-semibold text-white">
                {TRAINING_MODES[selectedMode].name} - {selectedSize}×{selectedSize}
              </h2>
            </div>

            {rankings.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                暂无该模式的记录，快去挑战吧！
              </div>
            ) : (
              <div className="space-y-2">
                {rankings.map((record, index) => (
                  <motion.div
                    key={record.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                      index < 3
                        ? 'bg-gradient-to-r from-amber-500/10 to-transparent border-amber-500/20'
                        : 'bg-white/5 border-white/5 hover:border-white/10'
                    }`}
                  >
                    {/* 排名 */}
                    <div className="w-10 text-center">
                      {index < 3 ? (
                        <Medal className={`w-6 h-6 mx-auto ${getMedalColor(index)}`} />
                      ) : (
                        <span className="text-lg font-bold text-slate-500">
                          {index + 1}
                        </span>
                      )}
                    </div>

                    {/* 时间 */}
                    <div className="flex-1">
                      <div className="font-bold text-xl text-white font-mono">
                        {formatTime(record.duration)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {new Date(record.timestamp).toLocaleDateString('zh-CN')}
                      </div>
                    </div>

                    {/* 错误数 */}
                    <div className="text-right">
                      {record.errors === 0 ? (
                        <span className="text-emerald-400 text-sm font-medium">
                          完美
                        </span>
                      ) : (
                        <span className="text-rose-400 text-sm">
                          {record.errors} 错误
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
