import React from 'react';
import { ViewState } from '../types';
import { 
  LayoutDashboard, 
  Activity, 
  GraduationCap, 
  CalendarDays, 
  MessageSquareText, 
  Bot,
  LogOut,
  Settings
} from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView, isMobileMenuOpen, setIsMobileMenuOpen }) => {
  
  const navItems = [
    { id: ViewState.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
    { id: ViewState.TIMELINE, label: 'Case Status', icon: Activity },
    { id: ViewState.CLASSROOM, label: 'Classroom', icon: GraduationCap },
    { id: ViewState.CALENDAR, label: 'Calendar', icon: CalendarDays },
    { id: ViewState.MESSAGES, label: 'Messages', icon: MessageSquareText },
  ];

  const handleNavClick = (view: ViewState) => {
    setView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-slate-100 shadow-xl lg:shadow-none lg:translate-x-0 transition-transform duration-300 ease-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo Area */}
          <div className="p-8 pb-4">
            <div className="flex items-center gap-2 text-brand-700">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-brand-500/30">
                L
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">Lumina<span className="text-brand-600 font-light">Legal</span></span>
            </div>
            <p className="text-xs text-slate-400 mt-2 font-medium ml-1">CLIENT PORTAL</p>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 px-4 space-y-2 mt-6">
            <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Menu</p>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${currentView === item.id 
                    ? 'bg-brand-50 text-brand-700 font-medium shadow-sm ring-1 ring-brand-200' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <item.icon className={`w-5 h-5 ${currentView === item.id ? 'text-brand-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                {item.label}
              </button>
            ))}

            <div className="pt-8">
              <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Assistance</p>
               <button
                onClick={() => handleNavClick(ViewState.AI_CHAT)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden
                  ${currentView === ViewState.AI_CHAT
                    ? 'bg-gradient-to-r from-violet-50 to-fuchsia-50 text-violet-700 font-medium ring-1 ring-violet-200' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <Bot className={`w-5 h-5 ${currentView === ViewState.AI_CHAT ? 'text-violet-600' : 'text-slate-400'}`} />
                <span>AI Assistant</span>
                {currentView !== ViewState.AI_CHAT && (
                  <span className="absolute right-4 w-2 h-2 bg-violet-500 rounded-full animate-pulse"></span>
                )}
              </button>
            </div>
          </nav>

          {/* User Profile Snippet */}
          <div className="p-4 border-t border-slate-100">
            <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
              <img src="https://picsum.photos/100/100" alt="User" className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">Alex Richardson</p>
                <p className="text-xs text-slate-500 truncate">Case #492-22-CA</p>
              </div>
              <Settings className="w-4 h-4 text-slate-400" />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Navigation;