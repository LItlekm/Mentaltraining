import { create } from 'zustand';
import type { TrainingRecord, TrainingMode, GridSize } from '../types';
import { storage, generateId, getTodayString } from '../utils';
import { STORAGE_KEYS } from '../constants';

interface RecordState {
  records: TrainingRecord[];

  // 操作
  addRecord: (record: Omit<TrainingRecord, 'id'>) => void;
  getRecordsByMode: (mode: TrainingMode) => TrainingRecord[];
  getRecordsBySize: (size: GridSize) => TrainingRecord[];
  getBestTime: (mode: TrainingMode, size: GridSize) => number | null;
  getRecentRecords: (limit?: number) => TrainingRecord[];
  getTodayRecords: () => TrainingRecord[];
  clearRecords: () => void;
  loadRecords: () => void;
}

export const useRecordStore = create<RecordState>((set, get) => ({
  records: [],

  addRecord: (record) => {
    const newRecord: TrainingRecord = {
      ...record,
      id: generateId(),
    };

    const records = [newRecord, ...get().records].slice(0, 100); // 保留最近100条
    set({ records });
    storage.set(STORAGE_KEYS.TRAINING_RECORDS, records);
  },

  getRecordsByMode: (mode) => {
    return get().records.filter((r) => r.mode === mode);
  },

  getRecordsBySize: (size) => {
    return get().records.filter((r) => r.size === size);
  },

  getBestTime: (mode, size) => {
    const records = get().records.filter(
      (r) => r.mode === mode && r.size === size && r.completed
    );
    if (records.length === 0) return null;
    return Math.min(...records.map((r) => r.duration));
  },

  getRecentRecords: (limit = 10) => {
    return get().records.slice(0, limit);
  },

  getTodayRecords: () => {
    const today = getTodayString();
    return get().records.filter((r) => {
      const recordDate = new Date(r.timestamp).toISOString().split('T')[0];
      return recordDate === today;
    });
  },

  clearRecords: () => {
    set({ records: [] });
    storage.remove(STORAGE_KEYS.TRAINING_RECORDS);
  },

  loadRecords: () => {
    const records = storage.get<TrainingRecord[]>(STORAGE_KEYS.TRAINING_RECORDS, []);
    set({ records });
  },
}));
