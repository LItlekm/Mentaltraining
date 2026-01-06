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
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-display font-bold text-white mb-6">训练统计</h1>
      </motion.div>

      {/* 统计概览 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="text-center py-6">
              <div className="w-12 h-12 mx-auto mb-3 bg-indigo-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
                <Activity className="w-6 h-6 text-indigo-400" />
              </div>
              <div className="text-3xl font-bold text-white font-mono">
                {stats.totalGames}
              </div>
              <div className="text-sm text-slate-500">总训练次数</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="text-center py-6">
              <div className="w-12 h-12 mx-auto mb-3 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30">
                <Clock className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="text-3xl font-bold text-white font-mono">
                {formatTime(stats.totalTime)}
              </div>
              <div className="text-sm text-slate-500">总训练时间</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="text-center py-6">
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
                <TrendingUp className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-white font-mono">
                {formatTime(stats.averageTime)}
              </div>
              <div className="text-sm text-slate-500">平均用时</div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Card hover>
            <CardContent className="text-center py-6">
              <div className="w-12 h-12 mx-auto mb-3 bg-orange-500/20 rounded-xl flex items-center justify-center border border-orange-500/30">
                <Target className="w-6 h-6 text-orange-400" />
              </div>
              <div className="text-3xl font-bold text-white font-mono">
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
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Card>
            <CardContent>
              <h2 className="text-lg font-display font-semibold text-white mb-4">
                最近训练趋势
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                      dataKey="name"
                      stroke="#64748b"
                      fontSize={12}
                    />
                    <YAxis
                      stroke="#64748b"
                      fontSize={12}
                      tickFormatter={(value) => `${value}s`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(15, 23, 42, 0.9)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '12px',
                        backdropFilter: 'blur(10px)',
                      }}
                      labelStyle={{ color: '#94a3b8' }}
                      itemStyle={{ color: '#e2e8f0' }}
                      formatter={(value) => [`${value}秒`, '用时']}
                    />
                    <Line
                      type="monotone"
                      dataKey="time"
                      stroke="#6366f1"
                      strokeWidth={2}
                      dot={{ fill: '#6366f1', strokeWidth: 2, stroke: '#6366f1' }}
                      activeDot={{ r: 6, fill: '#818cf8' }}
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
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-display font-semibold text-white mb-4">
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
                    className="flex items-center justify-between py-3 px-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 hover:bg-white/[0.07] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/20 rounded-lg flex items-center justify-center font-bold text-indigo-400 border border-indigo-500/30">
                        {record.size}²
                      </div>
                      <div>
                        <div className="font-medium text-slate-200">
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
                      <div className="font-bold text-white font-mono">
                        {formatTime(record.duration)}
                      </div>
                      {record.errors > 0 && (
                        <div className="text-xs text-rose-400">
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
