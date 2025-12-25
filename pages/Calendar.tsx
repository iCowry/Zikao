import React, { useState, useEffect } from 'react';
import { TimelineEvent } from '../types';
import { Clock } from '../components/Icons';

interface CalendarProps {
  events: TimelineEvent[];
}

export const Calendar: React.FC<CalendarProps> = ({ events }) => {
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number}>({ days: 0, hours: 0 });

  useEffect(() => {
    // Find next exam date
    const examEvent = events.find(e => e.title.includes('统考') && e.isUpcoming);
    
    if (examEvent && examEvent.exactDate) {
      const calculateTime = () => {
        const now = new Date();
        const diff = examEvent.exactDate!.getTime() - now.getTime();
        
        if (diff > 0) {
           const days = Math.floor(diff / (1000 * 60 * 60 * 24));
           const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
           setTimeLeft({ days, hours });
        }
      };
      
      calculateTime();
      const timer = setInterval(calculateTime, 1000 * 60); // update every minute
      return () => clearInterval(timer);
    }
  }, [events]);

  return (
    <div className="pb-24 animate-fade-in">
       {/* Countdown Banner */}
       <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-b-3xl shadow-lg mb-8 text-white">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-medium opacity-90">距离 4月统考</h2>
            <Clock className="w-6 h-6 opacity-60" />
          </div>
          <div className="flex items-baseline gap-1">
             <span className="text-5xl font-bold tracking-tight">{timeLeft.days}</span>
             <span className="text-lg opacity-80 mr-4">天</span>
             <span className="text-2xl font-semibold opacity-90">{timeLeft.hours}</span>
             <span className="text-sm opacity-80">小时</span>
          </div>
          <p className="mt-4 text-sm text-blue-100 bg-white/10 inline-block px-3 py-1 rounded-full backdrop-blur-sm">
            考试时间：2025年4月12-13日
          </p>
       </div>

       {/* Timeline */}
       <div className="px-6">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
             <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
             备考时间轴
          </h3>
          
          <div className="relative border-l-2 border-slate-200 ml-3 space-y-10 pb-10">
             {events.map((event, index) => (
                <div key={event.id} className="relative pl-8">
                   {/* Dot */}
                   <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 ${
                     event.isUpcoming ? 'bg-white border-blue-500 ring-4 ring-blue-50' : 'bg-slate-300 border-slate-300'
                   }`}></div>
                   
                   {/* Content */}
                   <div>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                         event.isUpcoming ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                         {event.date}
                      </span>
                      <h4 className={`mt-2 text-base font-semibold ${
                         event.isUpcoming ? 'text-slate-800' : 'text-slate-500'
                      }`}>
                         {event.title}
                      </h4>
                      <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                         {event.description}
                      </p>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </div>
  );
};