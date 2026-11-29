import React from 'react';
import Navbar from './Navbar';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full p-6">
        {children}
      </main>
      <footer className="py-8 text-center text-slate-400 text-sm border-t border-slate-200 bg-white/50">
        <p>© 2026 Saathi • Understanding Minds</p>
      </footer>
    </div>
  );
}
