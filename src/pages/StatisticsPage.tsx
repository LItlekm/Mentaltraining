import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Clock, Target, TrendingUp, Activity } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { useRecordStore } from '../stores';
import { formatTime } from '../utils';

export function StatisticsPage() {
  const { records } = useRecordStore();

  const stats = useMemo(() => {
    if (records.length === 0) {
      return {
        totalGames: 0,
        totalTime: 0,
        averageTime: 0,
        averageErrors: 0,
        chartData: [],
      };
    }

    const totalTime = records.reduce((sum, r) => sum + r.duration, 0);
    const totalErrors = records.reduce((sum, r) => sum + r.errors, 0);

    // 准备图表数据（最近20条记录）
    const chartData = records
      .slice(0, 20)
      .reverse()
      .map((r, index) => ({
        name: `#${index + 1}`,
        time: Math.round(r.duration / 1000 * 100) / 100, // 转换为秒
        errors: r.errors,
      }));

    return {
      totalGames: records.length,
      totalTime,
      averageTime: Math.round(totalTime / records.length),
      averageErrors: (totalErrors / records.length).toFixed(1),
      chartData,
    };
  }, [records]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-slate-800 mb-6">训练统计</h1>
      </motion.div>

      {/* 统计概览 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardContent className="text-center py-6">
              <Activity className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-800">
                {stats.totalGames}
              </div>
              <div className="text-sm text-slate-500">总训练次数</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardContent className="text-center py-6">
              <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-800 font-mono">
                {formatTime(stats.totalTime)}
              </div>
              <div className="text-sm text-slate-500">总训练时间</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <CardContent className="text-center py-6">
              <TrendingUp className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-800 font-mono">
                {formatTime(stats.averageTime)}
              </div>
              <div className="text-sm text-slate-500">平均用时</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <CardContent className="text-center py-6">
              <Target className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-slate-800">
                {stats.averageErrors}
              </div>
              <div className="text-sm text-slate-500">平均错误</div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* 趋势图表 */}
      {stats.chartData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent>
              <h2 className="text-lg font-semibold text-slate-800 mb-4">
                最近训练趋势
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="name"
                      stroke="#94a3b8"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      fontSize={12}
                      tickFormatter={(value) => `${value}s`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`${value}秒`, '用时']}
                    />
                    <Line
                      type="monotone"
                      dataKey="time"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 历史记录 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              训练历史
            </h2>
            {records.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                暂无训练记录，开始你的第一次训练吧！
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {records.map((record) => (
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
                          {record.mode === 'number' && '数字模式'}
                          {record.mode === 'letter' && '字母模式'}
                          {record.mode === 'dual-color' && '双色模式'}
                          {record.mode === 'stroop' && '颜色干扰'}
                        </div>
                        <div className="text-xs text-slate-500">
                          {new Date(record.timestamp).toLocaleString('zh-CN')}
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
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
