import React from 'react';
import { CaseStage, CaseStageStatus } from '../types';
import { CheckCircle2, Circle, Clock, ChevronRight } from 'lucide-react';

interface StatusTimelineProps {
  stages: CaseStage[];
}

const StatusTimeline: React.FC<StatusTimelineProps> = ({ stages }) => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in-up">
       <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Case Timeline</h2>
        <p className="text-slate-500">Track the lifecycle of your case from start to finish.</p>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
        <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-slate-100"></div>

            <div className="space-y-12">
                {stages.map((stage, index) => {
                    const isActive = stage.status === CaseStageStatus.ACTIVE;
                    const isCompleted = stage.status === CaseStageStatus.COMPLETED;
                    
                    return (
                        <div key={stage.id} className={`relative flex gap-6 ${stage.status === CaseStageStatus.PENDING ? 'opacity-50 grayscale' : 'opacity-100'}`}>
                            {/* Icon Marker */}
                            <div className={`
                                w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 z-10 border-4 transition-all duration-300
                                ${isActive ? 'bg-white border-brand-500 shadow-xl shadow-brand-500/20' : 
                                  isCompleted ? 'bg-brand-500 border-white text-white' : 'bg-slate-50 border-white text-slate-300'}
                            `}>
                                {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : 
                                 isActive ? <Clock className="w-8 h-8 text-brand-600 animate-pulse" /> :
                                 <Circle className="w-8 h-8" />}
                            </div>

                            {/* Content */}
                            <div className={`flex-1 pt-2 transition-all duration-300 ${isActive ? 'translate-x-2' : ''}`}>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                                    <h3 className={`text-lg font-bold ${isActive ? 'text-brand-700' : 'text-slate-800'}`}>
                                        {stage.title}
                                    </h3>
                                    {stage.date && (
                                        <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                                            {stage.date}
                                        </span>
                                    )}
                                </div>
                                <p className="text-slate-600 leading-relaxed text-sm max-w-xl">
                                    {stage.description}
                                </p>
                                
                                {isActive && (
                                    <div className="mt-4 flex gap-2">
                                        <button className="text-xs font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                                            Learn about this stage <ChevronRight className="w-3 h-3" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>
    </div>
  );
};

export default StatusTimeline;