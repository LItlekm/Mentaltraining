import type { TrainingMode, GridSize } from '../types';

// 训练模式配置
export const TRAINING_MODES: Record<TrainingMode, { name: string; description: string }> = {
  number: {
    name: '数字模式',
    description: '经典数字训练，按顺序点击1-N',
  },
  letter: {
    name: '字母模式',
    description: '字母训练，按顺序点击A-Z',
  },
  'dual-color': {
    name: '双色模式',
    description: '红蓝双色数字交替训练',
  },
  stroop: {
    name: '颜色干扰',
    description: '颜色文字与背景色不同，增加难度',
  },
};

// 难度等级配置
export const GRID_SIZES: Record<GridSize, { name: string; cells: number }> = {
  3: { name: '简单 3×3', cells: 9 },
  4: { name: '较易 4×4', cells: 16 },
  5: { name: '标准 5×5', cells: 25 },
  6: { name: '困难 6×6', cells: 36 },
  7: { name: '专家 7×7', cells: 49 },
};

// 颜色配置
export const COLORS = {
  red: '#ef4444',
  blue: '#3b82f6',
  green: '#22c55e',
  yellow: '#eab308',
  purple: '#a855f7',
  orange: '#f97316',
  pink: '#ec4899',
  cyan: '#06b6d4',
};

// Stroop 模式颜色词
export const STROOP_WORDS = ['红', '蓝', '绿', '黄', '紫', '橙'];
export const STROOP_COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

// 本地存储键
export const STORAGE_KEYS = {
  USER_SETTINGS: 'schulte_user_settings',
  TRAINING_RECORDS: 'schulte_training_records',
  TRAINING_PLAN: 'schulte_training_plan',
};

// 默认用户设置
export const DEFAULT_USER_SETTINGS = {
  nickname: '训练者',
  avatar: '',
  defaultMode: 'number' as TrainingMode,
  defaultSize: 5 as GridSize,
  soundEnabled: true,
  vibrationEnabled: true,
};

// 默认训练计划
export const DEFAULT_TRAINING_PLAN = {
  dailyGoal: 5,
  todayCount: 0,
  streak: 0,
  lastTrainDate: '',
};
