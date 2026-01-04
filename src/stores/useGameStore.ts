import { create } from 'zustand';
import type { Cell, TrainingMode, GridSize, GameStatus, DifficultyOptions } from '../types';
import { generateSchulteTable } from '../utils';

interface GameState {
  // 游戏配置
  mode: TrainingMode;
  size: GridSize;
  difficultyOptions: DifficultyOptions;

  // 游戏状态
  status: GameStatus;
  cells: Cell[];
  currentIndex: number;
  errors: number;

  // 计时
  startTime: number | null;
  endTime: number | null;

  // 操作
  setMode: (mode: TrainingMode) => void;
  setSize: (size: GridSize) => void;
  setDifficultyOptions: (options: Partial<DifficultyOptions>) => void;
  initGame: () => void;
  startGame: () => void;
  handleCellClick: (cell: Cell) => boolean;
  pauseGame: () => void;
  resumeGame: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  // 初始配置
  mode: 'number',
  size: 5,
  difficultyOptions: {
    randomColors: false,
    hideClickedState: false,
  },

  // 初始状态
  status: 'idle',
  cells: [],
  currentIndex: 0,
  errors: 0,
  startTime: null,
  endTime: null,

  setMode: (mode) => set({ mode }),

  setSize: (size) => set({ size }),

  setDifficultyOptions: (options) => set((state) => ({
    difficultyOptions: { ...state.difficultyOptions, ...options },
  })),

  initGame: () => {
    const { mode, size, difficultyOptions } = get();
    const cells = generateSchulteTable(size, mode, difficultyOptions);
    set({
      status: 'ready',
      cells,
      currentIndex: 0,
      errors: 0,
      startTime: null,
      endTime: null,
    });
  },

  startGame: () => {
    set({
      status: 'playing',
      startTime: performance.now(),
    });
  },

  handleCellClick: (cell) => {
    const { status, currentIndex, size } = get();

    if (status !== 'playing') return false;

    const totalCells = size * size;
    const expectedId = currentIndex;

    // 检查是否点击正确
    if (cell.id === expectedId) {
      const newIndex = currentIndex + 1;

      // 检查是否完成
      if (newIndex >= totalCells) {
        set({
          currentIndex: newIndex,
          status: 'completed',
          endTime: performance.now(),
        });
      } else {
        set({ currentIndex: newIndex });
      }
      return true;
    } else {
      // 点击错误
      set({ errors: get().errors + 1 });
      return false;
    }
  },

  pauseGame: () => {
    if (get().status === 'playing') {
      set({ status: 'paused' });
    }
  },

  resumeGame: () => {
    if (get().status === 'paused') {
      set({ status: 'playing' });
    }
  },

  resetGame: () => {
    set({
      status: 'idle',
      cells: [],
      currentIndex: 0,
      errors: 0,
      startTime: null,
      endTime: null,
    });
  },
}));
