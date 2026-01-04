import { v4 as uuidv4 } from 'uuid';
import type { Cell, TrainingMode, GridSize, DifficultyOptions } from '../types';
import { COLORS, STROOP_WORDS, STROOP_COLORS } from '../constants';

// 随机颜色数组
const RANDOM_COLORS = [
  '#ef4444', // red
  '#f97316', // orange
  '#eab308', // yellow
  '#22c55e', // green
  '#06b6d4', // cyan
  '#3b82f6', // blue
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#6366f1', // indigo
  '#14b8a6', // teal
];

/**
 * 获取随机颜色
 */
function getRandomColor(): string {
  return RANDOM_COLORS[Math.floor(Math.random() * RANDOM_COLORS.length)];
}

/**
 * Fisher-Yates 洗牌算法
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * 生成舒尔特表数据
 */
export function generateSchulteTable(
  size: GridSize,
  mode: TrainingMode,
  options?: DifficultyOptions
): Cell[] {
  const count = size * size;
  let cells: Cell[] = [];
  const useRandomColors = options?.randomColors && (mode === 'number' || mode === 'letter');

  switch (mode) {
    case 'number':
      cells = Array.from({ length: count }, (_, i) => ({
        id: i,
        value: String(i + 1),
        color: useRandomColors ? getRandomColor() : undefined,
      }));
      break;

    case 'letter':
      cells = Array.from({ length: count }, (_, i) => ({
        id: i,
        value: String.fromCharCode(65 + i), // A-Z
        color: useRandomColors ? getRandomColor() : undefined,
      }));
      break;

    case 'dual-color':
      cells = Array.from({ length: count }, (_, i) => ({
        id: i,
        value: String(i + 1),
        color: i % 2 === 0 ? COLORS.red : COLORS.blue,
      }));
      break;

    case 'stroop':
      cells = Array.from({ length: count }, (_, i) => {
        const wordIndex = i % STROOP_WORDS.length;
        const colorIndex = (wordIndex + 1 + Math.floor(Math.random() * (STROOP_COLORS.length - 1))) % STROOP_COLORS.length;
        return {
          id: i,
          value: STROOP_WORDS[wordIndex],
          color: COLORS[STROOP_COLORS[colorIndex] as keyof typeof COLORS],
        };
      });
      break;
  }

  return shuffle(cells);
}

/**
 * 获取下一个期望的值
 */
export function getExpectedValue(index: number, mode: TrainingMode): string {
  switch (mode) {
    case 'number':
    case 'dual-color':
      return String(index + 1);
    case 'letter':
      return String.fromCharCode(65 + index);
    case 'stroop':
      return STROOP_WORDS[index % STROOP_WORDS.length];
  }
}

/**
 * 格式化时间（毫秒转为显示格式）
 */
export function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const remainingMs = Math.floor((ms % 1000) / 10);

  if (minutes > 0) {
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}.${remainingMs.toString().padStart(2, '0')}`;
  }
  return `${remainingSeconds}.${remainingMs.toString().padStart(2, '0')}`;
}

/**
 * 格式化日期
 */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * 获取今天的日期字符串
 */
export function getTodayString(): string {
  return new Date().toISOString().split('T')[0];
}

/**
 * 生成唯一ID
 */
export function generateId(): string {
  return uuidv4();
}

/**
 * 计算准确率
 */
export function calculateAccuracy(totalClicks: number, errors: number): number {
  if (totalClicks === 0) return 100;
  return Math.round(((totalClicks - errors) / totalClicks) * 100);
}

/**
 * 本地存储工具
 */
export const storage = {
  get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to remove from localStorage:', error);
    }
  },
};
