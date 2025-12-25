import React from 'react';
import { ViewState } from '../types';
import { BookOpen, Calendar as CalendarIcon, User, Library, Layers } from './Icons';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
  showNav: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeView, onNavigate, showNav }) => {
  
  const NavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => {
    const isActive = activeView === view;
    return (
      <button 
        onClick={() => onNavigate(view)}
        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
          ${isActive 
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 lg:shadow-none' 
            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
          }`}
      >
        <Icon className={`w-6 h-6 ${isActive ? 'fill-blue-50/20' : ''} group-hover:scale-110 transition-transform`} />
        <span className={`text-sm font-bold ${isActive ? 'text-white' : ''}`}>{label}</span>
      </button>
    );
  };

  const MobileNavItem = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => {
    const isActive = activeView === view;
    return (
      <button 
        onClick={() => onNavigate(view)}
        className={`flex flex-col items-center gap-1 transition-colors duration-200 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
      >
        <Icon className={`w-6 h-6 ${isActive ? 'fill-blue-50' : ''}`} />
        <span className="text-[10px] font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row max-w-7xl mx-auto shadow-2xl md:my-0 md:rounded-none overflow-hidden relative">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-100 h-screen sticky top-0 p-6 z-40">
        <div className="flex items-center gap-3 mb-10 px-2">
           <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
             <BookOpen className="w-5 h-5 text-white" />
           </div>
           <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">自考伴侣</h1>
        </div>
        
        <nav className="space-y-2 flex-1">
          <div className="text-xs font-bold text-slate-400 px-4 mb-2 uppercase tracking-wider">个人中心</div>
          <NavItem view="DASHBOARD" icon={BookOpen} label="学习计划" />
          <NavItem view="CALENDAR" icon={CalendarIcon} label="考试日历" />
          <NavItem view="SETTINGS" icon={User} label="我的设置" />
          
          <div className="mt-8 text-xs font-bold text-slate-400 px-4 mb-2 uppercase tracking-wider">资源中心</div>
          <NavItem view="MAJOR_LIB" icon={Library} label="专业库" />
          <NavItem view="PAPER_LIB" icon={Layers} label="真题库" />
        </nav>

        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 mt-auto">
           <p className="text-xs text-slate-500 text-center">© 2025 Zikao Mate Web</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-h-screen relative overflow-y-auto h-screen scroll-smooth">
        {children}
        {/* Spacer for mobile nav */}
        <div className="h-24 md:hidden"></div> 
      </main>

      {/* Mobile Bottom Navigation */}
      {showNav && (
        <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-slate-100 px-4 py-3 flex justify-between items-center z-50 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <MobileNavItem view="DASHBOARD" icon={BookOpen} label="学习" />
          <MobileNavItem view="CALENDAR" icon={CalendarIcon} label="日历" />
          <div className="w-px h-8 bg-slate-200 mx-1"></div>
          <MobileNavItem view="MAJOR_LIB" icon={Library} label="专业库" />
          <MobileNavItem view="PAPER_LIB" icon={Layers} label="真题" />
          <div className="w-px h-8 bg-slate-200 mx-1"></div>
          <MobileNavItem view="SETTINGS" icon={User} label="我的" />
        </nav>
      )}
    </div>
  );
};