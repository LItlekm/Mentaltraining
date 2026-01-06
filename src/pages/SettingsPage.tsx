import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Volume2, Vibrate, Trash2, Save } from 'lucide-react';
import { Card, CardContent } from '../components/ui';
import { Button, Modal } from '../components/ui';
import { useUserStore, useRecordStore } from '../stores';
import { TRAINING_MODES } from '../constants';
import type { TrainingMode, GridSize } from '../types';

export function SettingsPage() {
  const { settings, updateSettings } = useUserStore();
  const { clearRecords, records } = useRecordStore();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [nickname, setNickname] = useState(settings.nickname);
  const [hasChanges, setHasChanges] = useState(false);

  const handleNicknameChange = (value: string) => {
    setNickname(value);
    setHasChanges(value !== settings.nickname);
  };

  const handleSaveNickname = () => {
    updateSettings({ nickname });
    setHasChanges(false);
  };

  const handleToggle = (key: 'soundEnabled' | 'vibrationEnabled') => {
    updateSettings({ [key]: !settings[key] });
  };

  const handleModeChange = (mode: TrainingMode) => {
    updateSettings({ defaultMode: mode });
  };

  const handleSizeChange = (size: GridSize) => {
    updateSettings({ defaultSize: size });
  };

  const handleClearData = () => {
    clearRecords();
    setShowClearConfirm(false);
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-display font-bold text-white mb-6">设置</h1>
      </motion.div>

      {/* 用户信息 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <User className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-display font-semibold text-white">用户信息</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  昵称
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={nickname}
                    onChange={(e) => handleNicknameChange(e.target.value)}
                    maxLength={20}
                    className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                    placeholder="输入昵称"
                  />
                  {hasChanges && (
                    <Button
                      size="sm"
                      leftIcon={<Save size={16} />}
                      onClick={handleSaveNickname}
                    >
                      保存
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 默认设置 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              默认训练设置
            </h2>

            <div className="space-y-4">
              {/* 默认模式 */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  默认模式
                </label>
                <div className="flex gap-2 flex-wrap">
                  {(Object.keys(TRAINING_MODES) as TrainingMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => handleModeChange(mode)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        settings.defaultMode === mode
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                          : 'bg-white/5 text-slate-300 border border-white/10 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      {TRAINING_MODES[mode].name}
                    </button>
                  ))}
                </div>
              </div>

              {/* 默认难度 */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">
                  默认难度
                </label>
                <div className="flex gap-2">
                  {([3, 4, 5, 6, 7] as GridSize[]).map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeChange(size)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium font-mono transition-all ${
                        settings.defaultSize === size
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

      {/* 音效设置 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              反馈设置
            </h2>

            <div className="space-y-4">
              {/* 音效开关 */}
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-indigo-400" />
                  <div>
                    <div className="font-medium text-slate-200">音效</div>
                    <div className="text-sm text-slate-500">点击时播放音效</div>
                  </div>
                </div>
                <button
                  onClick={() => handleToggle('soundEnabled')}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.soundEnabled ? 'bg-indigo-500' : 'bg-white/10'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
                    animate={{ left: settings.soundEnabled ? 26 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>

              {/* 振动开关 */}
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <Vibrate className="w-5 h-5 text-purple-400" />
                  <div>
                    <div className="font-medium text-slate-200">振动</div>
                    <div className="text-sm text-slate-500">点击时振动反馈（移动端）</div>
                  </div>
                </div>
                <button
                  onClick={() => handleToggle('vibrationEnabled')}
                  className={`relative w-12 h-7 rounded-full transition-colors ${
                    settings.vibrationEnabled ? 'bg-indigo-500' : 'bg-white/10'
                  }`}
                >
                  <motion.div
                    className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
                    animate={{ left: settings.vibrationEnabled ? 26 : 4 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 数据管理 */}
      <motion.div
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <Card>
          <CardContent>
            <h2 className="text-lg font-display font-semibold text-white mb-4">
              数据管理
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                <div>
                  <div className="font-medium text-slate-200">训练记录</div>
                  <div className="text-sm text-slate-500">
                    共 <span className="text-indigo-400 font-mono">{records.length}</span> 条记录
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Trash2 size={16} />}
                  onClick={() => setShowClearConfirm(true)}
                  className="text-rose-400 border-rose-500/30 hover:bg-rose-500/10"
                  disabled={records.length === 0}
                >
                  清空
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 确认清空对话框 */}
      <Modal
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        title="确认清空"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-slate-400">
            确定要清空所有训练记录吗？此操作不可恢复。
          </p>
          <div className="flex gap-3 justify-end">
            <Button variant="ghost" onClick={() => setShowClearConfirm(false)}>
              取消
            </Button>
            <Button
              variant="primary"
              onClick={handleClearData}
              className="bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-500/25"
            >
              确认清空
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
