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

// 难度选项
export interface DifficultyOptions {
  randomColors: boolean;      // 数字随机颜色
  hideClickedState: boolean;  // 点击后不改变样式
}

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

// ==================== Stroop 训练类型 ====================

// Stroop 训练模式
export type StroopGameMode = 'classic' | 'timed' | 'endless';

// Stroop 游戏状态
export type StroopStatus = 'idle' | 'playing' | 'completed';

// Stroop 题目
export interface StroopQuestion {
  word: string;           // 显示的文字（如"红"）
  textColor: string;      // 文字颜色（如蓝色的hex值）
  correctColorName: string; // 正确答案的颜色名（如"蓝"）
}

// Stroop 颜色选项
export interface StroopColor {
  name: string;     // 颜色名称（如"红"）
  value: string;    // 颜色值（如"#ef4444"）
}

// Stroop 训练记录
export interface StroopRecord {
  id: string;
  mode: StroopGameMode;
  score: number;          // 正确数
  errors: number;         // 错误数
  totalRounds: number;    // 总轮数
  averageReactionTime: number; // 平均反应时间（毫秒）
  timestamp: number;
}
