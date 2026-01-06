import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Grid3X3,
  Palette,
  BarChart3,
  Trophy,
  Calendar,
  Settings,
  Menu,
  X,
  Brain,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: '舒尔特', icon: Grid3X3 },
  { path: '/stroop', label: 'Stroop', icon: Palette },
  { path: '/statistics', label: '统计', icon: BarChart3 },
  { path: '/ranking', label: '排行', icon: Trophy },
  { path: '/plan', label: '计划', icon: Calendar },
  { path: '/settings', label: '设置', icon: Settings },
];

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
            </div>
            <div>
              <span className="font-display text-lg text-white">MindTrainer</span>
              <span className="hidden sm:block text-xs text-slate-500">专注力训练</span>
            </div>
          </Link>

          {/* 桌面导航 */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative px-4 py-2 rounded-xl"
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-white/5 rounded-xl border border-white/10"
                      transition={{ type: 'spring', duration: 0.3 }}
                    />
                  )}
                  <span
                    className={`relative flex items-center gap-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-indigo-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* 移动端菜单按钮 */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* 移动端导航菜单 */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-4 border-t border-white/5"
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/5 text-indigo-400 border border-white/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </motion.nav>
        )}
      </div>
    </header>
  );
}
