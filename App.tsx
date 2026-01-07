import React, { useState } from 'react';
import { ViewState, CaseStage, CaseStageStatus, Resource, CalendarEvent } from './types';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import StatusTimeline from './components/StatusTimeline';
import Classroom from './components/Classroom';
import CalendarView from './components/CalendarView';
import AIChat from './components/AIChat';
import { Menu, Bell } from 'lucide-react';

// --- MOCK DATA ---
const mockStages: CaseStage[] = [
  { id: '1', title: 'Case Review & Investigation', description: 'Initial gathering of evidence, police reports, and witness statements.', status: CaseStageStatus.COMPLETED, date: 'Oct 12, 2023' },
  { id: '2', title: 'Medical Treatment', description: 'Client undergoing necessary medical procedures. Documenting injuries.', status: CaseStageStatus.COMPLETED, date: 'Jan 15, 2024' },
  { id: '3', title: 'Demand Package Preparation', description: 'Compiling all bills, records, and evidence into a formal demand letter sent to the insurance.', status: CaseStageStatus.ACTIVE, date: 'Current' },
  { id: '4', title: 'Negotiation', description: 'Discussions with insurance adjusters to reach a fair settlement offer.', status: CaseStageStatus.PENDING },
  { id: '5', title: 'Litigation (If Needed)', description: 'Filing a lawsuit if a fair settlement cannot be reached.', status: CaseStageStatus.PENDING },
  { id: '6', title: 'Settlement & Disbursement', description: 'Finalizing checks, paying liens, and distributing funds to client.', status: CaseStageStatus.PENDING },
];

const mockResources: Resource[] = [
  { id: '1', title: 'What is a Deposition?', type: 'VIDEO', duration: '4:20', category: 'Litigation', thumbnailUrl: 'https://picsum.photos/id/1/400/225', locked: false },
  { id: '2', title: 'Understanding Your Policy Limits', type: 'DOCUMENT', duration: '5 min read', category: 'Insurance', thumbnailUrl: 'https://picsum.photos/id/2/400/225', locked: false },
  { id: '3', title: 'How to Prepare for Mediation', type: 'VIDEO', duration: '12:00', category: 'Negotiation', thumbnailUrl: 'https://picsum.photos/id/3/400/225', locked: true },
  { id: '4', title: 'Medical Records Retrieval Process', type: 'DOCUMENT', duration: '3 min read', category: 'Discovery', thumbnailUrl: 'https://picsum.photos/id/4/400/225', locked: false },
  { id: '5', title: 'The Settlement Check Breakdown', type: 'VIDEO', duration: '8:45', category: 'Settlement', thumbnailUrl: 'https://picsum.photos/id/5/400/225', locked: true },
];

// Events logic: Need one active event for the dashboard
const today = new Date();
const mockEvents: CalendarEvent[] = [
  { id: '1', title: 'Review Demand Draft', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2, 14, 0), type: 'TASK', description: 'Please review the draft sent to your email.' },
  { id: '2', title: 'Call with Case Manager', date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5, 10, 30), type: 'MEETING', description: 'Monthly update regarding treatment status.' },
  { id: '3', title: 'Statute of Limitations Warning', date: new Date(today.getFullYear(), today.getMonth() + 1, 15), type: 'DEADLINE', description: 'Internal reminder (System).' },
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (view) {
      case ViewState.DASHBOARD:
        return <Dashboard stages={mockStages} nextEvent={mockEvents[0]} changeView={setView} />;
      case ViewState.TIMELINE:
        return <StatusTimeline stages={mockStages} />;
      case ViewState.CLASSROOM:
        return <Classroom resources={mockResources} />;
      case ViewState.CALENDAR:
        return <CalendarView events={mockEvents} />;
      case ViewState.AI_CHAT:
        return <AIChat />;
      case ViewState.MESSAGES:
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center p-8 animate-fade-in">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">💬</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Secure Messaging</h2>
                <p className="text-slate-500 max-w-md">
                    Directly message your attorney and case manager. All communications are encrypted and privileged.
                    <br/><br/>
                    <span className="text-sm italic text-slate-400">(This feature is currently under maintenance in this demo. Please use the AI Assistant for general queries.)</span>
                </p>
                <button 
                  onClick={() => setView(ViewState.AI_CHAT)}
                  className="mt-6 px-6 py-2 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-colors"
                >
                    Try AI Assistant Instead
                </button>
            </div>
        );
      default:
        return <Dashboard stages={mockStages} nextEvent={mockEvents[0]} changeView={setView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex font-sans text-slate-600">
      <Navigation 
        currentView={view} 
        setView={setView} 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 lg:ml-64 transition-all duration-300">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                    <Menu size={24} />
                </button>
                <span className="font-bold text-lg text-slate-900">Lumina<span className="text-brand-600 font-light">Legal</span></span>
            </div>
            <button className="p-2 relative">
               <Bell size={20} className="text-slate-500" />
               <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
        </header>

        {/* Desktop Header / Top Bar */}
        <div className="hidden lg:flex justify-end px-8 py-4 items-center gap-4">
             <button className="p-2 relative hover:bg-white rounded-full transition-colors group">
               <Bell size={20} className="text-slate-400 group-hover:text-slate-600 transition-colors" />
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-slate-50"></span>
            </button>
        </div>

        <div className="p-4 lg:p-8 max-w-7xl mx-auto pb-20">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;