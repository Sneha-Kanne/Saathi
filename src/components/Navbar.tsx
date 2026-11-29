import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeartHandshake } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-teal-400 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
            <HeartHandshake size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-teal-600">
            Saathi
          </span>
        </Link>
        
        <div className="flex items-center gap-6">
          <NavLink to="/" active={location.pathname === '/'} label="Home" />
          <NavLink to="/dashboard" active={location.pathname === '/dashboard'} label="Dashboard" />
        </div>
      </div>
    </nav>
  );
}

function NavLink({ to, active, label }: { to: string, active: boolean, label: string }) {
  return (
    <Link 
      to={to} 
      className={cn(
        "text-sm font-semibold transition-colors",
        active ? "text-indigo-600" : "text-slate-500 hover:text-indigo-500"
      )}
    >
      {label}
    </Link>
  );
}
