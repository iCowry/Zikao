import React, { useState, useMemo } from 'react';
import { Major, Province, Course } from '../types';
import { Search, MapPin, School, Book, ChevronRight, Filter, X } from '../components/Icons';

interface MajorLibraryProps {
  majors: Major[];
  provinces: Province[];
  onMajorClick: (major: Major) => void;
}

export const MajorLibrary: React.FC<MajorLibraryProps> = ({ majors, provinces, onMajorClick }) => {
  const [selectedProvinceId, setSelectedProvinceId] = useState<string>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMajors = useMemo(() => {
    return majors.filter(major => {
      const matchProvince = selectedProvinceId === 'ALL' || major.id.startsWith(selectedProvinceId);
      const matchLevel = selectedLevel === 'ALL' || major.level === selectedLevel;
      const matchSearch = major.name.includes(searchTerm) || major.university.includes(searchTerm);
      return matchProvince && matchLevel && matchSearch;
    });
  }, [majors, selectedProvinceId, selectedLevel, searchTerm]);

  return (
    <div className="pb-24 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white px-6 py-6 border-b border-slate-100 sticky top-0 z-20">
        <h1 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
           <Book className="w-6 h-6 text-blue-600" /> 专业资料库
        </h1>
        
        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4">
           {/* Search */}
           <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                 type="text" 
                 placeholder="搜索专业或院校名称..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500"
              />
           </div>
           
           {/* Filters */}
           <div className="flex gap-2 overflow-x-auto hide-scrollbar">
              <select 
                 value={selectedProvinceId} 
                 onChange={(e) => setSelectedProvinceId(e.target.value)}
                 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-600 focus:ring-blue-500 focus:border-blue-500"
              >
                 <option value="ALL">全部省份</option>
                 {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>

              <select 
                 value={selectedLevel} 
                 onChange={(e) => setSelectedLevel(e.target.value)}
                 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-600 focus:ring-blue-500 focus:border-blue-500"
              >
                 <option value="ALL">全部层次</option>
                 <option value="专科">专科</option>
                 <option value="本科">本科</option>
              </select>
           </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
         {filteredMajors.length === 0 ? (
            <div className="col-span-full text-center py-20 text-slate-400">
               <Search className="w-12 h-12 mx-auto mb-2 opacity-20" />
               <p>没有找到符合条件的专业</p>
            </div>
         ) : (
            filteredMajors.map(major => (
               <div 
                  key={major.id} 
                  onClick={() => onMajorClick(major)}
                  className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden cursor-pointer group active:scale-[0.98]"
               >
                  <div className="p-5">
                     <div className="flex justify-between items-start mb-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${major.level === '本科' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                           {major.level}
                        </span>
                        <div className="flex items-center gap-1 text-slate-400 text-xs">
                           <MapPin className="w-3 h-3" />
                           {major.id.startsWith('ZJ') ? '浙江' : '江苏'}
                        </div>
                     </div>
                     <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">{major.name}</h3>
                     <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                        <School className="w-4 h-4" />
                        {major.university}
                     </div>
                     <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
                        <span className="text-xs text-slate-400">共 {major.courses.length} 门课程</span>
                        <span className="flex items-center gap-1 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                           查看详情 <ChevronRight className="w-4 h-4" />
                        </span>
                     </div>
                  </div>
               </div>
            ))
         )}
      </div>
    </div>
  );
};