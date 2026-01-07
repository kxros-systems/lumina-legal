import React from 'react';
import { CaseStage, CaseStageStatus, CalendarEvent } from '../types';
import { ArrowRight, Clock, ShieldCheck, FileText, Bell } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  stages: CaseStage[];
  nextEvent: CalendarEvent | null;
  changeView: (view: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stages, nextEvent, changeView }) => {
  const activeStage = stages.find(s => s.status === CaseStageStatus.ACTIVE) || stages[stages.length - 1];
  const completedCount = stages.filter(s => s.status === CaseStageStatus.COMPLETED).length;
  const progress = (completedCount / stages.length) * 100;

  const chartData = [
    { name: 'Completed', value: completedCount },
    { name: 'Remaining', value: stages.length - completedCount }
  ];
  const COLORS = ['#0ea5e9', '#e2e8f0'];

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex.</h1>
        <p className="text-slate-500">Here is the latest movement on your case.</p>
      </header>

      {/* Main Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
            <ShieldCheck size={120} />
          </div>
          
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700 mb-2 border border-brand-100">
                Active Stage
              </span>
              <h2 className="text-xl font-bold text-slate-800">{activeStage.title}</h2>
              <p className="text-slate-500 mt-1 max-w-md text-sm">{activeStage.description}</p>
            </div>
            <div className="h-16 w-16 hidden sm:block">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    innerRadius={20}
                    outerRadius={30}
                    paddingAngle={0}
                    dataKey="value"
                    stroke="none"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="relative pt-4">
             <div className="flex justify-between text-xs text-slate-400 font-medium mb-2">
                <span>Case Started</span>
                <span>Est. Settlement</span>
             </div>
            <div className="overflow-hidden h-3 mb-4 text-xs flex rounded-full bg-slate-100">
              <div 
                style={{ width: `${progress}%` }} 
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-brand-500 to-brand-400 transition-all duration-1000 ease-out"
              ></div>
            </div>
            <button 
                onClick={() => changeView('TIMELINE')}
                className="text-sm font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1 transition-colors"
            >
              View Full Timeline <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Up Next / Action Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg shadow-slate-900/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4 text-slate-300">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Up Next</span>
            </div>
            {nextEvent ? (
              <>
                 <h3 className="text-lg font-bold mb-1">{nextEvent.title}</h3>
                 <p className="text-slate-400 text-sm mb-4">{nextEvent.description}</p>
                 <div className="inline-block bg-white/10 backdrop-blur-md rounded-lg px-3 py-2 text-sm font-medium border border-white/10">
                    {nextEvent.date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                 </div>
              </>
            ) : (
                <p className="text-slate-400">No upcoming events scheduled.</p>
            )}
          </div>
          <button 
             onClick={() => changeView('CALENDAR')}
             className="w-full mt-6 py-2 bg-white text-slate-900 rounded-lg text-sm font-bold hover:bg-slate-100 transition-colors"
          >
            Open Calendar
          </button>
        </div>
      </div>

      {/* Grid for Quick Actions / Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Recent Updates */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
           <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                 <Bell className="w-4 h-4 text-brand-500" /> Recent Updates
              </h3>
           </div>
           <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                 <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 flex-shrink-0"></div>
                 <div>
                    <p className="text-slate-700 font-medium">Medical Records Received</p>
                    <p className="text-slate-400 text-xs">2 hours ago</p>
                 </div>
              </li>
              <li className="flex gap-3 text-sm">
                 <div className="w-2 h-2 rounded-full bg-brand-500 mt-1.5 flex-shrink-0"></div>
                 <div>
                    <p className="text-slate-700 font-medium">Insurance Adjuster Contacted</p>
                    <p className="text-slate-400 text-xs">Yesterday</p>
                 </div>
              </li>
           </ul>
        </div>

        {/* Learning */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 flex items-center gap-2">
                 <FileText className="w-4 h-4 text-orange-500" /> Recommended
              </h3>
           </div>
           <div className="group cursor-pointer" onClick={() => changeView('CLASSROOM')}>
              <div className="aspect-video bg-slate-100 rounded-lg mb-3 overflow-hidden relative">
                 <img src="https://picsum.photos/400/225" alt="Thumbnail" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                 <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center pl-1">
                       <div className="border-y-[6px] border-y-transparent border-l-[10px] border-l-slate-900"></div>
                    </div>
                 </div>
              </div>
              <p className="text-sm font-semibold text-slate-800 leading-snug group-hover:text-brand-600 transition-colors">Understanding Your Deposition</p>
              <p className="text-xs text-slate-400 mt-1">Car Accident Classroom • 5 min</p>
           </div>
        </div>

        {/* Contact */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
             <div className="w-16 h-16 rounded-full bg-slate-100 mb-3 overflow-hidden">
                <img src="https://picsum.photos/200/200" className="w-full h-full object-cover" alt="Attorney" />
             </div>
             <h3 className="font-bold text-slate-800">Sarah Jenkins</h3>
             <p className="text-xs text-slate-500 font-medium mb-4">Lead Attorney</p>
             <button 
                onClick={() => changeView('MESSAGES')}
                className="w-full py-2 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:border-brand-300 hover:text-brand-600 hover:bg-brand-50 transition-all"
             >
                Send Message
             </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;