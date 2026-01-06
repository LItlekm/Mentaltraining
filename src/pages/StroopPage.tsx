import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowLeft } from 'lucide-react';
import { useStroopStore } from '../stores';
import { StroopCard, ColorButtons, StroopResult } from '../features/stroop/components';
import { Button, Card, CardContent } from '../components/ui';
import { STROOP_GAME_MODES, STROOP_DEFAULTS } from '../constants';
import type { StroopGameMode } from '../types';

export function StroopPage() {
  const navigate = useNavigate();

  const {
    mode,
    status,
    currentQuestion,
    currentRound,
    score,
    errors,
    reactionTimes,
    remainingTime,
    setMode,
    startGame,
    handleAnswer,
    resetGame,
    updateRemainingTime,
    loadRecords,
    getBestScore,
  } = useStroopStore();

  // 加载历史记录
  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  // 限时模式计时器
  useEffect(() => {
    if (status !== 'playing' || mode !== 'timed') return;

    const interval = setInterval(() => {
      const newTime = remainingTime - 100;
      updateRemainingTime(newTime);
    }, 100);

    return () => clearInterval(interval);
  }, [status, mode, remainingTime, updateRemainingTime]);

  const handleStart = useCallback(() => {
    startGame();
  }, [startGame]);

  const handleRestart = useCallback(() => {
    resetGame();
    startGame();
  }, [resetGame, startGame]);

  const handleBackToHome = useCallback(() => {
    resetGame();
    navigate('/');
  }, [resetGame, navigate]);

  const onColorClick = useCallback(
    (colorName: string) => {
      handleAnswer(colorName);
    },
    [handleAnswer]
  );

  // 计算平均反应时间
  const averageReactionTime = reactionTimes.length > 0
    ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
    : 0;

  // 获取当前模式最佳成绩
  const bestScore = getBestScore(mode);

  // 获取显示的轮数/进度信息
  const getProgressInfo = () => {
    switch (mode) {
      case 'classic':
        return `第 ${currentRound} / ${STROOP_DEFAULTS.classicRounds} 轮`;
      case 'timed':
        const seconds = Math.ceil(remainingTime / 1000);
        return `剩余 ${seconds} 秒`;
      case 'endless':
        return `连续正确 ${score} 次`;
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* 顶部信息栏 */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <button
          onClick={() => {
            resetGame();
            navigate('/');
          }}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span>返回</span>
        </button>

        <div className="text-center">
          <div className="font-display font-medium text-white">Stroop 训练</div>
          <div className="text-sm text-slate-500">
            {STROOP_GAME_MODES[mode].name}
          </div>
        </div>

        <div className="w-20" />
      </motion.div>

      <AnimatePresence mode="wait">
        {/* 准备界面 */}
        {status === 'idle' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <Card className="w-full max-w-md">
              <CardContent className="space-y-6">
                {/* 模式选择 */}
                <div>
                  <h3 className="text-sm font-medium text-slate-400 mb-3">选择模式</h3>
                  <div className="space-y-2">
                    {(Object.keys(STROOP_GAME_MODES) as StroopGameMode[]).map((m) => (
                      <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={`
                          w-full p-3 rounded-xl text-left transition-all
                          ${
                            mode === m
                              ? 'bg-purple-500/20 border border-purple-500/50 shadow-lg shadow-purple-500/10'
                              : 'bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10'
                          }
                        `}
                      >
                        <div className={`font-medium ${mode === m ? 'text-purple-300' : 'text-slate-200'}`}>
                          {STROOP_GAME_MODES[m].name}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          {STROOP_GAME_MODES[m].description}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 游戏说明 */}
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <h4 className="font-medium text-slate-200 mb-2">游戏规则</h4>
                  <p className="text-sm text-slate-400">
                    屏幕会显示一个颜色词，但文字的颜色与词义不同。
                    请点击<strong className="text-white">文字的实际颜色</strong>，而不是词义。
                  </p>
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  leftIcon={<Play size={20} />}
                  onClick={handleStart}
                >
                  开始训练
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* 游戏中界面 */}
        {status === 'playing' && currentQuestion && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 0.4 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            {/* 进度信息 */}
            <div className="mb-8 text-center">
              <div className="text-lg font-medium text-white font-mono">
                {getProgressInfo()}
              </div>
              <div className="text-sm text-slate-400 mt-1">
                正确: <span className="text-emerald-400 font-mono">{score}</span> | 错误: <span className="text-rose-400 font-mono">{errors}</span>
              </div>
            </div>

            {/* Stroop 卡片 */}
            <StroopCard question={currentQuestion} />

            {/* 提示文字 */}
            <div className="mt-6 mb-4 text-slate-400">
              请点击文字的<span className="font-medium text-white">颜色</span>
            </div>

            {/* 颜色按钮 */}
            <ColorButtons onColorClick={onColorClick} />
          </motion.div>
        )}

        {/* 完成界面 */}
        {status === 'completed' && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex items-center justify-center"
          >
            <Card className="w-full max-w-md">
              <CardContent>
                <StroopResult
                  mode={mode}
                  score={score}
                  errors={errors}
                  averageReactionTime={averageReactionTime}
                  bestScore={bestScore}
                  onRestart={handleRestart}
                  onBackToHome={handleBackToHome}
                />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
