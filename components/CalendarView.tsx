import React from 'react';
import { CalendarEvent } from '../types';
import { ChevronLeft, ChevronRight, Gavel, FileWarning, Users, Calendar as CalIcon } from 'lucide-react';

interface CalendarViewProps {
  events: CalendarEvent[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ events }) => {
  // Mock current month visualization
  const days = Array.from({ length: 35 }, (_, i) => i + 1); // Simplified for UI demo
  const currentDate = new Date();
  
  const getEventForDay = (day: number) => {
    return events.find(e => e.date.getDate() === day && e.date.getMonth() === currentDate.getMonth());
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'COURT': return <Gavel size={14} className="text-red-600" />;
      case 'DEADLINE': return <FileWarning size={14} className="text-orange-600" />;
      case 'MEETING': return <Users size={14} className="text-blue-600" />;
      default: return <CalIcon size={14} className="text-slate-600" />;
    }
  };

  const getBgColor = (type: string) => {
    switch (type) {
      case 'COURT': return 'bg-red-50 border-red-200 text-red-700';
      case 'DEADLINE': return 'bg-orange-50 border-orange-200 text-orange-700';
      case 'MEETING': return 'bg-blue-50 border-blue-200 text-blue-700';
      default: return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-2xl font-bold text-slate-900">Legal Calendar</h2>
           <p className="text-slate-500">Upcoming court dates, deadlines, and meetings.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
           <button className="p-1 hover:bg-slate-100 rounded-lg"><ChevronLeft size={20} className="text-slate-500"/></button>
           <span className="font-semibold text-slate-800 min-w-[100px] text-center">
             {currentDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}
           </span>
           <button className="p-1 hover:bg-slate-100 rounded-lg"><ChevronRight size={20} className="text-slate-500"/></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">
         {/* Main Calendar Grid */}
         <div className="lg:col-span-5 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
               {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wide">
                     {d}
                  </div>
               ))}
            </div>
            <div className="grid grid-cols-7 auto-rows-[120px]">
               {days.map((day) => {
                  if (day > 31) return <div key={day} className="bg-slate-50/50"></div>;
                  const event = getEventForDay(day);
                  const isToday = day === currentDate.getDate();

                  return (
                     <div key={day} className={`p-2 border-r border-b border-slate-100 relative group transition-colors hover:bg-slate-50 ${isToday ? 'bg-brand-50/30' : ''}`}>
                        <span className={`text-sm font-medium block mb-2 ${isToday ? 'bg-brand-600 text-white w-7 h-7 flex items-center justify-center rounded-full shadow-md shadow-brand-500/30' : 'text-slate-700'}`}>
                           {day}
                        </span>
                        {event && (
                           <div className={`p-1.5 rounded-lg border text-[10px] font-semibold leading-tight cursor-pointer ${getBgColor(event.type)}`}>
                              <div className="flex items-center gap-1 mb-0.5">
                                 {getIcon(event.type)}
                                 <span className="truncate">{event.type}</span>
                              </div>
                              <p className="truncate opacity-90">{event.title}</p>
                           </div>
                        )}
                     </div>
                  );
               })}
            </div>
         </div>

         {/* Side List */}
         <div className="lg:col-span-2 space-y-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="font-bold text-slate-800 mb-4">Upcoming Events</h3>
               <div className="space-y-4">
                  {events.map(event => (
                     <div key={event.id} className="flex gap-3 items-start group">
                        <div className="flex flex-col items-center min-w-[3rem] bg-slate-50 rounded-lg p-2 border border-slate-100">
                           <span className="text-xs font-bold text-slate-400 uppercase">{event.date.toLocaleDateString(undefined, { month: 'short' })}</span>
                           <span className="text-xl font-bold text-slate-800">{event.date.getDate()}</span>
                        </div>
                        <div>
                           <h4 className="font-bold text-sm text-slate-800 group-hover:text-brand-600 transition-colors">{event.title}</h4>
                           <p className="text-xs text-slate-500 mt-1">{event.description}</p>
                           <span className={`inline-flex items-center gap-1 text-[10px] mt-2 px-2 py-0.5 rounded-full border ${getBgColor(event.type)} bg-opacity-20`}>
                             {getIcon(event.type)} {event.type}
                           </span>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CalendarView;