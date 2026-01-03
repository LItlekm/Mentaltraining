// 训练模式类型
export type TrainingMode = 'number' | 'letter' | 'dual-color' | 'stroop';

// 难度等级（网格大小）
export type GridSize = 3 | 4 | 5 | 6 | 7;

// 单元格数据
export interface Cell {
  id: number;
  value: string;
  color?: string;
  backgroundColor?: string;
}

// 训练记录
export interface TrainingRecord {
  id: string;
  mode: TrainingMode;
  size: GridSize;
  duration: number; // 毫秒
  errors: number;
  timestamp: number;
  completed: boolean;
}

// 用户设置
export interface UserSettings {
  nickname: string;
  avatar: string;
  defaultMode: TrainingMode;
  defaultSize: GridSize;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
}

// 训练计划
export interface TrainingPlan {
  dailyGoal: number;
  todayCount: number;
  streak: number;
  lastTrainDate: string;
}

// 游戏状态
export type GameStatus = 'idle' | 'ready' | 'playing' | 'paused' | 'completed';

// 训练结果
export interface TrainingResult {
  duration: number;
  errors: number;
  accuracy: number;
  isNewRecord: boolean;
}

// 统计数据
export interface Statistics {
  totalGames: number;
  totalTime: number;
  averageTime: number;
  bestTimes: Record<string, number>; // key: `${mode}-${size}`
  recentGames: TrainingRecord[];
}
