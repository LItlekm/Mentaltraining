import { create } from 'zustand';
import type { UserSettings, TrainingPlan } from '../types';
import { storage, getTodayString } from '../utils';
import { STORAGE_KEYS, DEFAULT_USER_SETTINGS, DEFAULT_TRAINING_PLAN } from '../constants';

interface UserState {
  settings: UserSettings;
  plan: TrainingPlan;

  // 设置操作
  updateSettings: (settings: Partial<UserSettings>) => void;
  resetSettings: () => void;

  // 训练计划操作
  updatePlan: (plan: Partial<TrainingPlan>) => void;
  incrementTodayCount: () => void;
  checkAndUpdateStreak: () => void;
  resetPlan: () => void;

  // 初始化
  loadUserData: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  settings: DEFAULT_USER_SETTINGS,
  plan: DEFAULT_TRAINING_PLAN,

  updateSettings: (newSettings) => {
    const settings = { ...get().settings, ...newSettings };
    set({ settings });
    storage.set(STORAGE_KEYS.USER_SETTINGS, settings);
  },

  resetSettings: () => {
    set({ settings: DEFAULT_USER_SETTINGS });
    storage.set(STORAGE_KEYS.USER_SETTINGS, DEFAULT_USER_SETTINGS);
  },

  updatePlan: (newPlan) => {
    const plan = { ...get().plan, ...newPlan };
    set({ plan });
    storage.set(STORAGE_KEYS.TRAINING_PLAN, plan);
  },

  incrementTodayCount: () => {
    const { plan } = get();
    const today = getTodayString();

    // 如果是新的一天，重置今日计数
    if (plan.lastTrainDate !== today) {
      get().checkAndUpdateStreak();
    }

    const newPlan = {
      ...plan,
      todayCount: plan.lastTrainDate === today ? plan.todayCount + 1 : 1,
      lastTrainDate: today,
    };

    set({ plan: newPlan });
    storage.set(STORAGE_KEYS.TRAINING_PLAN, newPlan);
  },

  checkAndUpdateStreak: () => {
    const { plan } = get();
    const today = getTodayString();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayString = yesterday.toISOString().split('T')[0];

    let newStreak = plan.streak;

    if (plan.lastTrainDate === yesterdayString) {
      // 连续训练
      newStreak = plan.streak + 1;
    } else if (plan.lastTrainDate !== today) {
      // 断了连续
      newStreak = 0;
    }

    const newPlan = {
      ...plan,
      streak: newStreak,
      todayCount: 0,
    };

    set({ plan: newPlan });
    storage.set(STORAGE_KEYS.TRAINING_PLAN, newPlan);
  },

  resetPlan: () => {
    set({ plan: DEFAULT_TRAINING_PLAN });
    storage.set(STORAGE_KEYS.TRAINING_PLAN, DEFAULT_TRAINING_PLAN);
  },

  loadUserData: () => {
    const settings = storage.get<UserSettings>(STORAGE_KEYS.USER_SETTINGS, DEFAULT_USER_SETTINGS);
    const plan = storage.get<TrainingPlan>(STORAGE_KEYS.TRAINING_PLAN, DEFAULT_TRAINING_PLAN);

    // 检查是否需要更新连续天数
    const today = getTodayString();
    if (plan.lastTrainDate && plan.lastTrainDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayString = yesterday.toISOString().split('T')[0];

      if (plan.lastTrainDate !== yesterdayString) {
        // 超过一天没训练，重置连续天数
        plan.streak = 0;
      }
      plan.todayCount = 0;
    }

    set({ settings, plan });
  },
}));
