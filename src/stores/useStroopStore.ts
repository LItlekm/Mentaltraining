import { create } from 'zustand';
import type { StroopGameMode, StroopStatus, StroopQuestion, StroopRecord } from '../types';
import { STROOP_COLOR_OPTIONS, STROOP_DEFAULTS, STROOP_STORAGE_KEY } from '../constants';
import { generateId, storage } from '../utils';

interface StroopState {
  // 游戏配置
  mode: StroopGameMode;

  // 游戏状态
  status: StroopStatus;
  currentQuestion: StroopQuestion | null;
  currentRound: number;
  score: number;
  errors: number;
  reactionTimes: number[];

  // 计时
  questionStartTime: number | null;
  gameStartTime: number | null;
  remainingTime: number; // 限时模式剩余时间

  // 历史记录
  records: StroopRecord[];

  // 操作
  setMode: (mode: StroopGameMode) => void;
  startGame: () => void;
  generateQuestion: () => void;
  handleAnswer: (colorName: string) => boolean;
  endGame: () => void;
  resetGame: () => void;
  updateRemainingTime: (time: number) => void;

  // 记录操作
  loadRecords: () => void;
  getBestScore: (mode: StroopGameMode) => number | null;
}

// 生成一道 Stroop 题目
function createStroopQuestion(): StroopQuestion {
  const colors = STROOP_COLOR_OPTIONS;

  // 随机选择一个词
  const wordIndex = Math.floor(Math.random() * colors.length);
  const word = colors[wordIndex].name;

  // 随机选择一个不同的颜色作为文字颜色
  let colorIndex = Math.floor(Math.random() * colors.length);
  while (colorIndex === wordIndex) {
    colorIndex = Math.floor(Math.random() * colors.length);
  }

  return {
    word,
    textColor: colors[colorIndex].value,
    correctColorName: colors[colorIndex].name,
  };
}

export const useStroopStore = create<StroopState>((set, get) => ({
  // 初始配置
  mode: 'classic',

  // 初始状态
  status: 'idle',
  currentQuestion: null,
  currentRound: 0,
  score: 0,
  errors: 0,
  reactionTimes: [],

  // 计时
  questionStartTime: null,
  gameStartTime: null,
  remainingTime: STROOP_DEFAULTS.timedDuration,

  // 历史记录
  records: [],

  setMode: (mode) => set({ mode }),

  startGame: () => {
    const question = createStroopQuestion();
    set({
      status: 'playing',
      currentQuestion: question,
      currentRound: 1,
      score: 0,
      errors: 0,
      reactionTimes: [],
      questionStartTime: performance.now(),
      gameStartTime: performance.now(),
      remainingTime: STROOP_DEFAULTS.timedDuration,
    });
  },

  generateQuestion: () => {
    const question = createStroopQuestion();
    set({
      currentQuestion: question,
      questionStartTime: performance.now(),
    });
  },

  handleAnswer: (colorName) => {
    const { status, currentQuestion, mode, currentRound, questionStartTime } = get();

    if (status !== 'playing' || !currentQuestion) return false;

    const isCorrect = colorName === currentQuestion.correctColorName;
    const reactionTime = questionStartTime ? performance.now() - questionStartTime : 0;

    if (isCorrect) {
      const newReactionTimes = [...get().reactionTimes, reactionTime];
      const newScore = get().score + 1;
      const newRound = currentRound + 1;

      // 检查是否完成（经典模式）
      if (mode === 'classic' && newRound > STROOP_DEFAULTS.classicRounds) {
        set({
          score: newScore,
          reactionTimes: newReactionTimes,
        });
        get().endGame();
        return true;
      }

      // 生成新题目
      const newQuestion = createStroopQuestion();
      set({
        score: newScore,
        currentRound: newRound,
        reactionTimes: newReactionTimes,
        currentQuestion: newQuestion,
        questionStartTime: performance.now(),
      });

      return true;
    } else {
      // 答错
      const newErrors = get().errors + 1;
      set({ errors: newErrors });

      // 无尽模式答错结束游戏
      if (mode === 'endless') {
        get().endGame();
      } else {
        // 其他模式生成新题目继续
        const newQuestion = createStroopQuestion();
        const newRound = currentRound + 1;

        // 经典模式检查是否完成
        if (mode === 'classic' && newRound > STROOP_DEFAULTS.classicRounds) {
          get().endGame();
        } else {
          set({
            currentRound: newRound,
            currentQuestion: newQuestion,
            questionStartTime: performance.now(),
          });
        }
      }

      return false;
    }
  },

  endGame: () => {
    const { mode, score, errors, reactionTimes, records } = get();

    // 计算平均反应时间
    const averageReactionTime = reactionTimes.length > 0
      ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length)
      : 0;

    // 创建新记录
    const newRecord: StroopRecord = {
      id: generateId(),
      mode,
      score,
      errors,
      totalRounds: score + errors,
      averageReactionTime,
      timestamp: Date.now(),
    };

    // 保存记录
    const updatedRecords = [newRecord, ...records].slice(0, 100);
    storage.set(STROOP_STORAGE_KEY, updatedRecords);

    set({
      status: 'completed',
      records: updatedRecords,
    });
  },

  resetGame: () => {
    set({
      status: 'idle',
      currentQuestion: null,
      currentRound: 0,
      score: 0,
      errors: 0,
      reactionTimes: [],
      questionStartTime: null,
      gameStartTime: null,
      remainingTime: STROOP_DEFAULTS.timedDuration,
    });
  },

  updateRemainingTime: (time) => {
    set({ remainingTime: time });
    // 限时模式时间到
    if (time <= 0 && get().mode === 'timed' && get().status === 'playing') {
      get().endGame();
    }
  },

  loadRecords: () => {
    const records = storage.get<StroopRecord[]>(STROOP_STORAGE_KEY, []);
    set({ records });
  },

  getBestScore: (mode) => {
    const { records } = get();
    const modeRecords = records.filter(r => r.mode === mode);
    if (modeRecords.length === 0) return null;
    return Math.max(...modeRecords.map(r => r.score));
  },
}));
