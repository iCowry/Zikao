import React, { useState, useMemo } from 'react';
import { PastPaper, Course } from '../types';
import { INITIAL_PAPERS, MAJORS } from '../data';
import { Layers, Search, UploadCloud, File, Download, Filter, FileText, Book, ChevronRight } from '../components/Icons';

export const PaperLibrary: React.FC = () => {
  const [papers, setPapers] = useState<PastPaper[]>(INITIAL_PAPERS);
  const [selectedCourseCode, setSelectedCourseCode] = useState<string | null>(null);
  const [courseSearchTerm, setCourseSearchTerm] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Extract all unique courses from Majors for the selector
  const allCourses = useMemo(() => {
    const map = new Map<string, Course>();
    MAJORS.forEach(major => {
      major.courses.forEach(course => {
        if (!map.has(course.courseCode)) {
          map.set(course.courseCode, course);
        }
      });
    });
    return Array.from(map.values());
  }, []);

  // Filter courses for sidebar
  const filteredCourses = allCourses.filter(c => 
    c.courseName.includes(courseSearchTerm) || c.courseCode.includes(courseSearchTerm)
  );

  // Filter papers for main view
  const displayedPapers = useMemo(() => {
    if (selectedCourseCode) {
      return papers.filter(p => p.courseCode === selectedCourseCode);
    }
    return papers; // Show all if none selected (or maybe top 10 recent)
  }, [papers, selectedCourseCode]);

  const selectedCourseName = selectedCourseCode 
    ? allCourses.find(c => c.courseCode === selectedCourseCode)?.courseName 
    : '全部真题';

  // Simulated file upload handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
       alert('请上传 PDF 格式的文件');
       return;
    }

    if (!selectedCourseCode) {
      alert('请先选择一门课程再上传');
      return;
    }

    setIsUploading(true);
    
    // Simulate network delay
    setTimeout(() => {
       const course = allCourses.find(c => c.courseCode === selectedCourseCode);
       const newPaper: PastPaper = {
          id: Date.now().toString(),
          title: file.name.replace('.pdf', ''),
          year: new Date().getFullYear().toString(),
          courseCode: selectedCourseCode,
          courseName: course?.courseName || '未知课程',
          size: (file.size / 1024 / 1024).toFixed(1) + 'MB',
          uploadDate: new Date().toISOString().split('T')[0]
       };
       setPapers([newPaper, ...papers]);
       setIsUploading(false);
       alert('上传成功！');
    }, 1500);
  };

  return (
    <div className="pb-24 bg-slate-50 min-h-screen flex flex-col md:flex-row h-screen">
       {/* Sidebar: Course Selector */}
       <div className="w-full md:w-80 bg-white border-r border-slate-200 flex flex-col h-[40vh] md:h-full z-10">
          <div className="p-4 border-b border-slate-100 bg-slate-50">
             <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3">1. 选择课程</h2>
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                   type="text" 
                   placeholder="搜索课程代码或名称..." 
                   value={courseSearchTerm}
                   onChange={(e) => setCourseSearchTerm(e.target.value)}
                   className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-blue-500"
                />
             </div>
          </div>
          <div className="flex-1 overflow-y-auto">
             <button 
                onClick={() => setSelectedCourseCode(null)}
                className={`w-full text-left px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors flex items-center justify-between ${selectedCourseCode === null ? 'bg-blue-50 text-blue-700' : 'text-slate-700'}`}
             >
                <span className="font-medium text-sm">全部最新真题</span>
                {selectedCourseCode === null && <ChevronRight className="w-4 h-4" />}
             </button>
             {filteredCourses.map(course => (
                <button 
                   key={course.courseCode}
                   onClick={() => setSelectedCourseCode(course.courseCode)}
                   className={`w-full text-left px-4 py-3 border-b border-slate-50 hover:bg-slate-50 transition-colors flex items-center justify-between ${selectedCourseCode === course.courseCode ? 'bg-blue-50 text-blue-700' : 'text-slate-700'}`}
                >
                   <div>
                      <div className="font-medium text-sm">{course.courseName}</div>
                      <div className="text-xs text-slate-400 font-mono">{course.courseCode}</div>
                   </div>
                   {selectedCourseCode === course.courseCode && <ChevronRight className="w-4 h-4" />}
                </button>
             ))}
          </div>
       </div>

       {/* Main Content: Paper List */}
       <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
          {/* Header */}
          <div className="bg-white px-6 py-6 border-b border-slate-200 shadow-sm z-20">
             <div className="flex justify-between items-start">
                <div>
                   <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                      <Layers className="w-6 h-6 text-blue-600" /> 
                      {selectedCourseName}
                   </h1>
                   <p className="text-slate-500 text-sm mt-1">
                      {selectedCourseCode 
                         ? `共找到 ${displayedPapers.length} 份相关真题` 
                         : '请选择左侧课程以查看具体真题，或浏览下方最新上传'}
                   </p>
                </div>
                
                {selectedCourseCode && (
                  <label className={`cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 transition-all shadow-lg shadow-blue-200 ${isUploading ? 'opacity-70 cursor-not-allowed' : ''}`}>
                      {isUploading ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            上传中...
                        </>
                      ) : (
                        <>
                            <UploadCloud className="w-4 h-4" />
                            贡献真题
                        </>
                      )}
                      <input type="file" accept=".pdf" className="hidden" disabled={isUploading} onChange={handleFileUpload} />
                  </label>
                )}
             </div>
          </div>

          {/* List Area */}
          <div className="flex-1 overflow-y-auto p-6">
             {displayedPapers.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                   <FileText className="w-12 h-12 mb-3 opacity-20" />
                   <p>暂无相关真题，您可以点击右上角上传贡献</p>
                </div>
             ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                   {displayedPapers.map(paper => (
                      <div key={paper.id} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                         <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-indigo-50 text-indigo-500 rounded-lg flex items-center justify-center flex-shrink-0">
                               <File className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                               <h3 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors truncate pr-8">
                                  {paper.title}
                               </h3>
                               <div className="flex flex-wrap gap-2 text-xs text-slate-500 mt-2">
                                  <span className="bg-slate-100 px-1.5 py-0.5 rounded">{paper.year}</span>
                                  <span className="bg-slate-100 px-1.5 py-0.5 rounded flex items-center gap-1">
                                    <Book className="w-3 h-3" /> {paper.courseName}
                                  </span>
                                  <span className="ml-auto text-slate-300">{paper.size}</span>
                               </div>
                            </div>
                         </div>
                         <button className="absolute right-4 top-4 p-2 text-slate-300 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all">
                            <Download className="w-5 h-5" />
                         </button>
                      </div>
                   ))}
                </div>
             )}
          </div>
       </div>
    </div>
  );
};