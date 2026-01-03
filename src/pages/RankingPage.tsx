import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { useRecordStore } from '../stores';
import { formatTime } from '../utils';
import { TRAINING_MODES, GRID_SIZES } from '../constants';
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-slate-800 mb-6">排行榜</h1>
      </motion.div>

      {/* 筛选器 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card>
          <CardContent>
            <div className="space-y-4">
              {/* 模式选择 */}
              <div>
                <div className="text-sm font-medium text-slate-600 mb-2">
                  训练模式
                </div>
                <div className="flex gap-2 flex-wrap">
                  {(Object.keys(TRAINING_MODES) as TrainingMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSelectedMode(mode)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedMode === mode
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {TRAINING_MODES[mode].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 难度选择 */}
              <div>
                <div className="text-sm font-medium text-slate-600 mb-2">
                  难度等级
                </div>
                <div className="flex gap-2">
                  {([3, 4, 5, 6, 7] as GridSize[]).map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'bg-blue-500 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <h2 className="text-lg font-semibold text-slate-800">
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
                    className={`flex items-center gap-4 p-4 rounded-xl ${
                      index < 3 ? 'bg-gradient-to-r from-slate-50 to-white' : 'bg-slate-50'
                    }`}
                  >
                    {/* 排名 */}
                    <div className="w-10 text-center">
                      {index < 3 ? (
                        <Medal className={`w-6 h-6 mx-auto ${getMedalColor(index)}`} />
                      ) : (
                        <span className="text-lg font-bold text-slate-400">
                          {index + 1}
                        </span>
                      )}
                    </div>

                    {/* 时间 */}
                    <div className="flex-1">
                      <div className="font-bold text-xl text-slate-800 font-mono">
                        {formatTime(record.duration)}
                      </div>
                      <div className="text-xs text-slate-500">
                        {new Date(record.timestamp).toLocaleDateString('zh-CN')}
                      </div>
                    </div>

                    {/* 错误数 */}
                    <div className="text-right">
                      {record.errors === 0 ? (
                        <span className="text-green-500 text-sm font-medium">
                          完美
                        </span>
                      ) : (
                        <span className="text-red-500 text-sm">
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
