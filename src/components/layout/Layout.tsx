import { type ReactNode } from 'react';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen relative">
      {/* 背景层 - 网格和光晕效果 */}
      <div className="bg-grid-pattern" />
      <div className="noise-overlay" />

      {/* 内容层 */}
      <div className="relative z-10">
        <Header />
        <main className="max-w-5xl mx-auto px-4 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
