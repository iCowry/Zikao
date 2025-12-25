import React, { useMemo } from 'react';
import { Major, Course, CourseCategory } from '../types';
import { ChevronLeft, School, MapPin, Book, Award, Brain, Calculator, Layers, FileText, CheckCircle } from '../components/Icons';

interface MajorDetailProps {
  major: Major;
  onBack: () => void;
  onCourseClick: (course: Course) => void;
}

export const MajorDetail: React.FC<MajorDetailProps> = ({ major, onBack, onCourseClick }) => {
  
  const groupedCourses = useMemo(() => {
    const groups: Record<string, Course[]> = {};
    major.courses.forEach(c => {
      if (!groups[c.category]) {
        groups[c.category] = [];
      }
      groups[c.category].push(c);
    });
    return groups;
  }, [major]);

  const totalCredits = major.courses.reduce((sum, c) => sum + c.credits, 0);

  // Helper to order categories
  const categoryOrder = [
    CourseCategory.PUBLIC,
    CourseCategory.CORE,
    CourseCategory.ELECTIVE,
    CourseCategory.PRACTICAL
  ];

  return (
    <div className="pb-24 bg-white min-h-screen animate-slide-in-right">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 pb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Book className="w-48 h-48" />
        </div>
        
        <button onClick={onBack} className="relative z-10 flex items-center gap-1 text-slate-300 hover:text-white mb-6 transition-colors">
          <ChevronLeft className="w-5 h-5" /> 返回专业库
        </button>

        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-xs font-bold px-2 py-0.5 rounded border ${major.level === '本科' ? 'bg-indigo-500/20 text-indigo-200 border-indigo-500/30' : 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30'}`}>
                   {major.level}
                </span>
                <span className="text-slate-400 text-xs flex items-center gap-1">
                   <MapPin className="w-3 h-3" /> {major.id.startsWith('ZJ') ? '浙江' : '江苏'}
                </span>
              </div>
              <h1 className="text-3xl font-bold mb-2">{major.name}</h1>
              <div className="flex items-center gap-2 text-slate-300 text-sm">
                <School className="w-4 h-4" />
                {major.university} <span className="text-slate-500">· 主考院校</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white shadow-sm border-b border-slate-100 -mt-6 mx-4 rounded-xl flex justify-around p-4 relative z-20">
         <div className="text-center">
            <div className="text-xs text-slate-400 mb-1">总学分</div>
            <div className="text-xl font-bold text-slate-800">{totalCredits}</div>
         </div>
         <div className="w-px bg-slate-100"></div>
         <div className="text-center">
            <div className="text-xs text-slate-400 mb-1">总科目</div>
            <div className="text-xl font-bold text-slate-800">{major.courses.length}</div>
         </div>
         <div className="w-px bg-slate-100"></div>
         <div className="text-center">
            <div className="text-xs text-slate-400 mb-1">必考课</div>
            <div className="text-xl font-bold text-slate-800">
               {major.courses.filter(c => c.category === CourseCategory.CORE || c.category === CourseCategory.PUBLIC).length}
            </div>
         </div>
      </div>

      {/* Course List */}
      <div className="p-4 space-y-8 mt-4">
        {categoryOrder.map(category => {
          const courses = groupedCourses[category];
          if (!courses || courses.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-sm font-bold text-slate-800 border-l-4 border-blue-600 pl-3 mb-4 flex items-center justify-between">
                {category}
                <span className="text-xs font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                   {courses.length} 门
                </span>
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {courses.map(course => (
                  <div 
                    key={course.courseCode}
                    onClick={() => onCourseClick(course)}
                    className="bg-slate-50 hover:bg-white hover:shadow-md border border-slate-100 rounded-xl p-4 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-xs font-mono text-slate-400">{course.courseCode}</span>
                       <span className="text-xs font-medium text-slate-500 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                          {course.credits} 学分
                       </span>
                    </div>
                    <h4 className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors mb-3 line-clamp-1">
                       {course.courseName}
                    </h4>
                    
                    <div className="flex items-center gap-2 mt-auto">
                        {course.isMathOrLogic ? (
                           <span className="flex items-center gap-1 text-[10px] text-indigo-500 bg-indigo-50 px-2 py-1 rounded">
                              <Calculator className="w-3 h-3" /> 理科/逻辑
                           </span>
                        ) : (
                           <span className="flex items-center gap-1 text-[10px] text-emerald-500 bg-emerald-50 px-2 py-1 rounded">
                              <FileText className="w-3 h-3" /> 文科/记忆
                           </span>
                        )}
                        <span className="text-[10px] text-slate-400 ml-auto">
                           {course.textbook.publisher}
                        </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* Major Notes and Suggestions */}
        {(major.notes || major.electiveSuggestion) && (
          <div className="space-y-6 mt-8 border-t border-slate-100 pt-6">
            
            {major.electiveSuggestion && (
               <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                  <h4 className="text-amber-800 font-bold mb-2 flex items-center gap-2">
                     <Brain className="w-5 h-5" /> 选考建议
                  </h4>
                  <p className="text-sm text-amber-900/80 leading-relaxed whitespace-pre-line">
                     {major.electiveSuggestion}
                  </p>
               </div>
            )}

            {major.notes && major.notes.length > 0 && (
               <div className="bg-slate-50 border border-slate-100 rounded-xl p-5">
                  <h4 className="text-slate-800 font-bold mb-2 flex items-center gap-2">
                     <FileText className="w-5 h-5" /> 报考说明
                  </h4>
                  <ul className="space-y-2">
                     {major.notes.map((note, index) => (
                        <li key={index} className="text-sm text-slate-600 leading-relaxed flex items-start gap-2">
                           <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-400 flex-shrink-0"></span>
                           {note}
                        </li>
                     ))}
                  </ul>
               </div>
            )}
          </div>
        )}

        {/* General Info Card */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mt-4">
           <h4 className="text-blue-800 font-bold mb-2 flex items-center gap-2">
              <Award className="w-5 h-5" /> 毕业申请提示
           </h4>
           <p className="text-sm text-blue-700/80 leading-relaxed">
              1. {major.level === '本科' ? '本科' : '专科'}生需完成所有必考课程及选考课程，总学分达到要求。<br/>
              {major.level === '本科' && '2. 申请学位通常需要英语(二)成绩合格或达到特定分数（如70分以上）。\n'}
              {major.courses.some(c => c.category === CourseCategory.PRACTICAL) && `3. 毕业环节（如论文或实践课）需在理论课程通过后方可报名申请。`}
           </p>
        </div>
      </div>
    </div>
  );
};