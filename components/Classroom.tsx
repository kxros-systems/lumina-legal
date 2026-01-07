import React, { useState } from 'react';
import { Resource } from '../types';
import { PlayCircle, FileText, Lock, Search } from 'lucide-react';

interface ClassroomProps {
  resources: Resource[];
}

const Classroom: React.FC<ClassroomProps> = ({ resources }) => {
  const [filter, setFilter] = useState('ALL');
  
  const filtered = resources.filter(r => filter === 'ALL' || r.type === filter);

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold text-slate-900">Car Accident Classroom</h2>
                <p className="text-slate-500">Curated resources specific to your case type.</p>
            </div>
            
            <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                {['ALL', 'VIDEO', 'DOCUMENT'].map((type) => (
                    <button
                        key={type}
                        onClick={() => setFilter(type)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            filter === type 
                            ? 'bg-slate-900 text-white shadow-md' 
                            : 'text-slate-500 hover:bg-slate-50'
                        }`}
                    >
                        {type === 'ALL' ? 'All' : type + 's'}
                    </button>
                ))}
            </div>
       </div>

       {/* Search Bar - Aesthetic only */}
       <div className="relative">
         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
         <input 
            type="text" 
            placeholder="Search for topics like 'Deposition', 'Mediation'..." 
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-sm"
         />
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((res) => (
                <div key={res.id} className={`group bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 ${res.locked ? 'opacity-75 grayscale' : ''}`}>
                    <div className="aspect-video relative overflow-hidden bg-slate-100">
                        <img src={res.thumbnailUrl} alt={res.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        
                        {res.locked ? (
                            <div className="absolute inset-0 bg-slate-900/50 flex flex-col items-center justify-center text-white backdrop-blur-[2px]">
                                <Lock className="w-8 h-8 mb-2 opacity-80" />
                                <span className="text-xs font-medium uppercase tracking-widest">Locked</span>
                            </div>
                        ) : (
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                {res.type === 'VIDEO' && (
                                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-lg transform scale-90 group-hover:scale-110 transition-transform">
                                        <PlayCircle className="w-6 h-6 text-slate-900" />
                                    </div>
                                )}
                            </div>
                        )}
                        
                        <div className="absolute top-3 left-3">
                            <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide border ${
                                res.type === 'VIDEO' ? 'bg-white/90 text-brand-700 border-white/50' : 'bg-slate-800/90 text-white border-transparent'
                            }`}>
                                {res.type}
                            </span>
                        </div>
                    </div>
                    
                    <div className="p-5">
                        <div className="flex justify-between items-start mb-2">
                             <span className="text-xs font-semibold text-brand-600">{res.category}</span>
                             <span className="text-xs text-slate-400">{res.duration}</span>
                        </div>
                        <h3 className="font-bold text-slate-800 mb-2 leading-tight group-hover:text-brand-700 transition-colors">{res.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-2">Learn the essentials about {res.title.toLowerCase()} and how it impacts your case timeline.</p>
                        
                        {!res.locked && (
                            <button className="mt-4 w-full py-2 rounded-lg bg-slate-50 text-slate-600 text-xs font-bold hover:bg-slate-100 transition-colors">
                                {res.type === 'VIDEO' ? 'Watch Now' : 'Read Article'}
                            </button>
                        )}
                    </div>
                </div>
            ))}
       </div>
    </div>
  );
};

export default Classroom;