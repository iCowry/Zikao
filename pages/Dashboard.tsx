
import React, { useMemo } from 'react';
import { Course, CourseCategory, CourseStatus, UserProfile, Major } from '../types';
import { ProgressRing } from '../components/ProgressRing';
import { CheckCircle, Circle, Clock, Brain, Calculator, Award, X, AlertCircle } from '../components/Icons';

interface DashboardProps {
  courses: Course[];
  userProfile: UserProfile;
  currentMajor?: Major;
  activeMajorId: string;
  onSwitchActiveMajor: (majorId: string) => void;
  onCourseClick: (course: Course) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  courses, 
  userProfile, 
  currentMajor, 
  activeMajorId,
  onSwitchActiveMajor,
  onCourseClick 
}) => {
  
  const stats = useMemo(() => {
    const totalCredits = courses.reduce((acc, c) => acc + c.credits, 0);
    const passedCredits = courses
      .filter(c => c.progress?.status === CourseStatus.PASSED)
      .reduce((acc, c) => acc + c.credits, 0);
    const percentage = totalCredits === 0 ? 0 : Math.round((passedCredits / totalCredits) * 100);
    return { totalCredits, passedCredits, percentage };
  }, [courses]);

  const groupedCourses = useMemo(() => {
    const groups: Record<string, Course[]> = {
      [CourseCategory.PUBLIC]: [],
      [CourseCategory.CORE]: [],
      [CourseCategory.ELECTIVE]: []
    };
    courses.forEach(c => {
      if (groups[c.category]) {
        groups[c.category].push(c);
      }
    });
    return groups;
  }, [courses]);

  const getStatusIcon = (status?: CourseStatus) => {
    switch (status) {
      case CourseStatus.PASSED:
        return <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-50" />;
      case CourseStatus.FAILED:
        return <X className="w-5 h-5 text-red-500" />;
      case CourseStatus.PREPARING:
        return <Clock className="w-5 h-5 text-amber-500" />;
      default:
        return <Circle className="w-5 h-5 text-slate-300" />;
    }
  };

  const getStatusText = (status?: CourseStatus) => {
    switch (status) {
      case CourseStatus.PASSED: return '已通过';
      case CourseStatus.FAILED: return '未通过';
      case CourseStatus.PREPARING: return '备考中';
      default: return '未开始';
    }
  };

  const getStatusColor = (status?: CourseStatus) => {
    switch (status) {
      case CourseStatus.PASSED: return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case CourseStatus.FAILED: return 'text-red-600 bg-red-50 border-red-100';
      case CourseStatus.PREPARING: return 'text-amber-600 bg-amber-50 border-amber-100';
      default: return 'text-slate-400 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header / Profile Card */}
      <div className="bg-white rounded-b-3xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            {userProfile.nickname} <Award className="w-5 h-5 text-blue-500" />
          </h1>
          {/* Major Switcher */}
          {userProfile.enrolledMajors.length > 1 && (
             <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
                {userProfile.enrolledMajors.map((m, idx) => (
                   <button
                      key={m.majorId}
                      onClick={() => onSwitchActiveMajor(m.majorId)}
                      className={`text-xs px-2 py-1 rounded-md transition-all ${
                         activeMajorId === m.majorId ? 'bg-white text-blue-600 shadow-sm font-bold' : 'text-slate-400 hover:text-slate-600'
                      }`}
                   >
                      专业{idx + 1}
                   </button>
                ))}
             </div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-slate-500 text-sm mt-1 max-w-[200px]">
              {currentMajor ? (
                 <>
                    <span className="block font-bold text-slate-700 text-lg mb-1">{currentMajor.name}</span>
                    <span className="block text-xs bg-slate-100 inline-block px-2 py-0.5 rounded text-slate-500">{currentMajor.university} · {currentMajor.level}</span>
                 </>
              ) : '未选择专业'}
            </div>
            <div className="mt-4 flex gap-4 text-sm">
               <div>
                  <p className="text-slate-400 text-xs">已修学分</p>
                  <p className="font-semibold text-slate-700 text-lg">
                    {stats.passedCredits} <span className="text-xs text-slate-400">/ {stats.totalCredits}</span>
                  </p>
               </div>
               <div>
                  <p className="text-slate-400 text-xs">剩余科目</p>
                  <p className="font-semibold text-slate-700 text-lg">
                    {courses.length - courses.filter(c => c.progress?.status === CourseStatus.PASSED).length}
                  </p>
               </div>
            </div>
          </div>
          <div>
            <ProgressRing radius={45} stroke={6} progress={stats.percentage} />
          </div>
        </div>

        {/* Professional Requirements & Notes Section */}
        {currentMajor && (
          (currentMajor.electiveSuggestion || (currentMajor.notes && currentMajor.notes.length > 0)) && (
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col gap-3 animate-fade-in">
               
               {/* Elective Suggestion */}
               {currentMajor.electiveSuggestion && (
                 <div className="bg-amber-50 rounded-xl p-3.5 border border-amber-100 flex gap-3">
                    <div className="mt-0.5">
                       <Brain className="w-4 h-4 text-amber-600" />
                    </div>
                    <div className="flex-1">
                       <p className="text-xs text-amber-800 leading-relaxed whitespace-pre-wrap font-medium">
                          {currentMajor.electiveSuggestion}
                       </p>
                    </div>
                 </div>
               )}

               {/* Major Notes */}
               {currentMajor.notes && currentMajor.notes.length > 0 && (
                 <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex gap-3">
                    <div className="mt-0.5">
                       <AlertCircle className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="flex-1">
                       <ul className="space-y-1.5">
                          {currentMajor.notes.map((note, idx) => (
                             <li key={idx} className="text-xs text-slate-600 leading-relaxed">
                                {note}
                             </li>
                          ))}
                       </ul>
                    </div>
                 </div>
               )}
            </div>
          )
        )}
      </div>

      {/* Course List */}
      <div className="px-4 space-y-6">
        {[CourseCategory.PUBLIC, CourseCategory.CORE, CourseCategory.ELECTIVE].map(category => {
          const catCourses = groupedCourses[category] || [];
          if (catCourses.length === 0) return null;

          return (
            <div key={category}>
              <h3 className="text-sm font-bold text-slate-400 mb-3 ml-1">{category}</h3>
              <div className="space-y-3">
                {catCourses.map(course => (
                  <div 
                    key={course.courseCode}
                    onClick={() => onCourseClick(course)}
                    className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm active:scale-[0.98] transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border ${getStatusColor(course.progress?.status)}`}>
                        {getStatusIcon(course.progress?.status)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="font-bold text-slate-800 text-sm">{course.courseName}</h4>
                          {course.isMathOrLogic && <Calculator className="w-3 h-3 text-indigo-400" />}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono">{course.courseCode}</span>
                          <span>·</span>
                          <span>{course.credits} 学分</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {course.progress?.status === CourseStatus.PASSED ? (
                         <div className="text-lg font-bold text-emerald-600">{course.progress.score}</div>
                      ) : (
                         <div className="text-xs font-medium px-2 py-1 rounded bg-slate-100 text-slate-500">
                            {getStatusText(course.progress?.status)}
                         </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
