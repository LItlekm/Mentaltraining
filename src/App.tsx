import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout';
import {
  HomePage,
  TrainPage,
  StroopPage,
  StatisticsPage,
  RankingPage,
  PlanPage,
  SettingsPage,
} from './pages';
import { useRecordStore, useUserStore, useGameStore } from './stores';

function App() {
  const loadRecords = useRecordStore((state) => state.loadRecords);
  const loadUserData = useUserStore((state) => state.loadUserData);
  const { setMode, setSize } = useGameStore();
  const { settings } = useUserStore();

  // 加载本地数据
  useEffect(() => {
    loadRecords();
    loadUserData();
  }, [loadRecords, loadUserData]);

  // 设置默认训练模式和难度
  useEffect(() => {
    setMode(settings.defaultMode);
    setSize(settings.defaultSize);
  }, [settings.defaultMode, settings.defaultSize, setMode, setSize]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/train" element={<TrainPage />} />
          <Route path="/stroop" element={<StroopPage />} />
          <Route path="/statistics" element={<StatisticsPage />} />
          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
