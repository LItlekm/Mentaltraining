import { useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, ArrowLeft } from 'lucide-react';
import { useGameStore, useRecordStore, useUserStore } from '../stores';
import { SchulteGrid, ModeSelector, ResultDisplay } from '../features/schulte/components';
import { Timer } from '../components/common';
import { Button, Card, CardContent } from '../components/ui';
import { TRAINING_MODES, GRID_SIZES } from '../constants';

export function TrainPage() {
  const navigate = useNavigate();

  const {
    mode,
    size,
    difficultyOptions,
    status,
    cells,
    currentIndex,
    errors,
    startTime,
    endTime,
    setMode,
    setSize,
    setDifficultyOptions,
    initGame,
    startGame,
    handleCellClick,
    pauseGame,
    resumeGame,
    resetGame,
  } = useGameStore();

  const { addRecord, getBestTime } = useRecordStore();
  const { incrementTodayCount } = useUserStore();

  const totalCells = size * size;
  const progress = (currentIndex / totalCells) * 100;
  const duration = endTime && startTime ? endTime - startTime : 0;
  const bestTime = getBestTime(mode, size);
  const isNewRecord = bestTime === null || (duration > 0 && duration < bestTime);

  // 保存训练记录
  useEffect(() => {
    if (status === 'completed' && duration > 0) {
      addRecord({
        mode,
        size,
        duration: Math.round(duration),
        errors,
        timestamp: Date.now(),
        completed: true,
      });
      incrementTodayCount();
    }
  }, [status, duration, mode, size, errors, addRecord, incrementTodayCount]);

  const handleStart = useCallback(() => {
    initGame();
    // 延迟一帧后开始，确保 UI 已更新
    requestAnimationFrame(() => {
      startGame();
    });
  }, [initGame, startGame]);

  const handleRestart = useCallback(() => {
    resetGame();
    handleStart();
  }, [resetGame, handleStart]);

  const handleBackToHome = useCallback(() => {
    resetGame();
    navigate('/');
  }, [resetGame, navigate]);

  const onCellClick = useCallback(
    (cell: { id: number; value: string; color?: string }) => {
      handleCellClick(cell);
    },
    [handleCellClick]
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* 顶部信息栏 */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            resetGame();
            navigate('/');
          }}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800"
        >
          <ArrowLeft size={20} />
          <span>返回</span>
        </button>

        <div className="text-center">
          <div className="font-medium text-slate-800">
            {TRAINING_MODES[mode].name}
          </div>
          <div className="text-sm text-slate-500">
            {GRID_SIZES[size].name}
          </div>
        </div>

        <div className="w-20" /> {/* 占位 */}
      </div>

      <AnimatePresence mode="wait">
        {/* 准备界面 */}
        {status === 'idle' && (
          <motion.div
            key="setup"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col items-center justify-center"
          >
            <Card className="w-full max-w-md">
              <CardContent className="space-y-6">
                <ModeSelector
                  mode={mode}
                  size={size}
                  difficultyOptions={difficultyOptions}
                  onModeChange={setMode}
                  onSizeChange={setSize}
                  onDifficultyChange={setDifficultyOptions}
                />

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
        {(status === 'ready' || status === 'playing' || status === 'paused') && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="flex-1 flex flex-col items-center"
          >
            {/* 计时器和进度 */}
            <div className="mb-6 text-center">
              <Timer
                isRunning={status === 'playing'}
                startTime={startTime}
              />

              {/* 进度条 */}
              <div className="mt-4 w-64 h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>

              <div className="mt-2 text-sm text-slate-500">
                {currentIndex} / {totalCells}
                {errors > 0 && (
                  <span className="ml-2 text-red-500">
                    错误: {errors}
                  </span>
                )}
              </div>
            </div>

            {/* 舒尔特表 */}
            <SchulteGrid
              cells={cells}
              size={size}
              currentIndex={currentIndex}
              onCellClick={onCellClick}
              disabled={status !== 'playing'}
              hideClickedState={difficultyOptions.hideClickedState}
            />

            {/* 控制按钮 */}
            <div className="mt-6 flex gap-3">
              {status === 'playing' ? (
                <Button
                  variant="secondary"
                  leftIcon={<Pause size={18} />}
                  onClick={pauseGame}
                >
                  暂停
                </Button>
              ) : status === 'paused' ? (
                <Button
                  leftIcon={<Play size={18} />}
                  onClick={resumeGame}
                >
                  继续
                </Button>
              ) : null}

              <Button
                variant="outline"
                leftIcon={<RotateCcw size={18} />}
                onClick={handleRestart}
              >
                重新开始
              </Button>
            </div>
          </motion.div>
        )}

        {/* 完成界面 */}
        {status === 'completed' && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex items-center justify-center"
          >
            <Card className="w-full max-w-md">
              <CardContent>
                <ResultDisplay
                  duration={duration}
                  errors={errors}
                  mode={mode}
                  size={size}
                  isNewRecord={isNewRecord}
                  bestTime={bestTime}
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
