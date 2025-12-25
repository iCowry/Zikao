
import React, { useState, useEffect } from 'react';
import { Course, CourseStatus, ExamRecord, CourseResource, Chapter } from '../types';
import { MOCK_COMMENTS } from '../data';
import { ChevronLeft, Book, ShoppingCart, FileText, PlayCircle, Download, MessageCircle, MoreVertical, CheckCircle, Clock, Circle, X, Plus, Calendar, Brain, PenTool, Save, Play, Eye, Trophy, ChevronRight, BookOpen, Layers } from '../components/Icons';

interface CourseDetailProps {
  course: Course;
  onBack: () => void;
  onStatusUpdate: (courseCode: string, newStatus: CourseStatus) => void;
  onAddRecord: (courseCode: string, record: ExamRecord) => void;
}

export const CourseDetail: React.FC<CourseDetailProps> = ({ course, onBack, onStatusUpdate, onAddRecord }) => {
  const [activeTab, setActiveTab] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false);
  const [showAddRecord, setShowAddRecord] = useState(false);
  
  // New Record Form State
  const [newScore, setNewScore] = useState('');
  const [newDate, setNewDate] = useState('');

  // Study Note State
  const [note, setNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  // Viewer / Quiz Modal State
  const [viewingResource, setViewingResource] = useState<CourseResource | null>(null);
  // Reader Modal State
  const [viewingChapter, setViewingChapter] = useState<Chapter | null>(null);

  const [quizState, setQuizState] = useState<{
     currentQuestionIndex: number;
     selectedOptionId: string | null;
     isAnswered: boolean;
     score: number;
     showResult: boolean;
  }>({
     currentQuestionIndex: 0,
     selectedOptionId: null,
     isAnswered: false,
     score: 0,
     showResult: false
  });

  // Load note from localStorage when course changes
  useEffect(() => {
    const savedNote = localStorage.getItem(`note_${course.courseCode}`);
    if (savedNote) {
      setNote(savedNote);
      setLastSaved(new Date().toLocaleTimeString());
    } else {
      setNote('');
      setLastSaved(null);
    }
    setIsEditingNote(false);
  }, [course.courseCode]);

  const handleSaveNote = () => {
    localStorage.setItem(`note_${course.courseCode}`, note);
    setLastSaved(new Date().toLocaleTimeString());
    setIsEditingNote(false);
  };

  // Helper to handle status change
  const handleStatusChange = (status: CourseStatus) => {
    onStatusUpdate(course.courseCode, status);
    setIsStatusMenuOpen(false);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScore || !newDate) return;
    
    const record: ExamRecord = {
       id: Date.now().toString(),
       date: newDate,
       score: parseInt(newScore),
    };
    onAddRecord(course.courseCode, record);
    setShowAddRecord(false);
    setNewScore('');
    setNewDate('');
  };

  // --- Quiz Handlers ---
  const handleStartQuiz = (resource: CourseResource) => {
     if (!resource.questions || resource.questions.length === 0) {
        alert("该资源暂无题目数据");
        return;
     }
     setViewingResource(resource);
     setQuizState({
        currentQuestionIndex: 0,
        selectedOptionId: null,
        isAnswered: false,
        score: 0,
        showResult: false
     });
  };

  const handleQuizAnswer = (optionId: string) => {
     if (quizState.isAnswered || !viewingResource?.questions) return;
     const currentQ = viewingResource.questions[quizState.currentQuestionIndex];
     const isCorrect = optionId === currentQ.correctOptionId;
     
     setQuizState(prev => ({
        ...prev,
        selectedOptionId: optionId,
        isAnswered: true,
        score: isCorrect ? prev.score + 1 : prev.score
     }));
  };

  const handleNextQuestion = () => {
     if (!viewingResource?.questions) return;
     if (quizState.currentQuestionIndex < viewingResource.questions.length - 1) {
        setQuizState(prev => ({
           ...prev,
           currentQuestionIndex: prev.currentQuestionIndex + 1,
           selectedOptionId: null,
           isAnswered: false
        }));
     } else {
        setQuizState(prev => ({ ...prev, showResult: true }));
     }
  };

  const closeViewer = () => {
     setViewingResource(null);
  };

  // --- Reader Handlers ---
  const handleChapterClick = (chapter: Chapter) => {
      setViewingChapter(chapter);
  };

  const closeReader = () => {
      setViewingChapter(null);
  };

  const nextChapter = () => {
      if (!viewingChapter || !course.outline) return;
      const currentIndex = course.outline.findIndex(c => c.id === viewingChapter.id);
      if (currentIndex < course.outline.length - 1) {
          setViewingChapter(course.outline[currentIndex + 1]);
      }
  };

  const prevChapter = () => {
      if (!viewingChapter || !course.outline) return;
      const currentIndex = course.outline.findIndex(c => c.id === viewingChapter.id);
      if (currentIndex > 0) {
          setViewingChapter(course.outline[currentIndex - 1]);
      }
  };

  const statusColors = {
    [CourseStatus.PASSED]: 'bg-emerald-100 text-emerald-700',
    [CourseStatus.FAILED]: 'bg-red-100 text-red-700',
    [CourseStatus.PREPARING]: 'bg-amber-100 text-amber-700',
    [CourseStatus.NOT_STARTED]: 'bg-slate-100 text-slate-600',
  };

  const statusLabels = {
    [CourseStatus.PASSED]: '已通过',
    [CourseStatus.FAILED]: '未通过',
    [CourseStatus.PREPARING]: '备考中',
    [CourseStatus.NOT_STARTED]: '未开始',
  };

  const currentStatus = course.progress?.status || CourseStatus.NOT_STARTED;
  const tabs = ['考试记录', '学习笔记', '教材', '资源', '考友圈'];

  return (
    <div className="pb-24 bg-white min-h-screen animate-slide-in-right relative">
      
      {/* --- Reader Modal (Textbook Content) --- */}
      {viewingChapter && (
          <div className="fixed inset-0 z-50 bg-white flex flex-col animate-fade-in">
              {/* Reader Header */}
              <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-white/95 backdrop-blur shadow-sm">
                  <div className="flex items-center gap-3 overflow-hidden">
                      <button onClick={closeReader} className="p-2 -ml-2 rounded-full hover:bg-slate-50 text-slate-500">
                          <X className="w-6 h-6" />
                      </button>
                      <div>
                        <h3 className="font-bold text-slate-800 text-sm truncate max-w-[200px]">{viewingChapter.title}</h3>
                        <p className="text-xs text-slate-400">电子教材 · 核心考点</p>
                      </div>
                  </div>
                  <div className="flex gap-2 text-slate-400">
                      <button className="p-2 rounded hover:bg-slate-100"><FileText className="w-5 h-5" /></button>
                  </div>
              </div>

              {/* Reader Content */}
              <div className="flex-1 overflow-y-auto p-6 bg-[#fdfbf7]">
                  <div className="max-w-xl mx-auto space-y-8 pb-10">
                      <h2 className="text-2xl font-bold text-slate-900 mb-6 font-serif">{viewingChapter.title}</h2>
                      
                      {viewingChapter.points.map((kp, idx) => (
                          <div key={kp.id} className="relative pl-4 border-l-2 border-slate-200">
                              <h4 className="font-bold text-slate-800 text-lg mb-2 flex items-center gap-2">
                                  {kp.isKey && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold">高频</span>}
                                  {kp.title}
                              </h4>
                              <p className="text-slate-700 leading-8 text-justify font-serif text-[17px]">
                                  {kp.content}
                              </p>
                          </div>
                      ))}

                      {viewingChapter.points.length === 0 && (
                          <div className="text-center text-slate-400 py-10">
                              本章节暂无核心考点收录，请阅读纸质教材。
                          </div>
                      )}
                  </div>
              </div>

              {/* Reader Footer Navigation */}
              <div className="p-4 border-t border-slate-100 bg-white flex justify-between items-center text-sm font-bold text-blue-600">
                  <button onClick={prevChapter} disabled={!course.outline || course.outline[0].id === viewingChapter.id} className="disabled:text-slate-300 disabled:cursor-not-allowed px-4 py-2">
                      上一章
                  </button>
                  <span className="text-slate-300 text-xs font-normal">
                      {course.outline ? `${course.outline.findIndex(c => c.id === viewingChapter.id) + 1} / ${course.outline.length}` : ''}
                  </span>
                  <button onClick={nextChapter} disabled={!course.outline || course.outline[course.outline.length - 1].id === viewingChapter.id} className="disabled:text-slate-300 disabled:cursor-not-allowed px-4 py-2">
                      下一章
                  </button>
              </div>
          </div>
      )}

      {/* --- Viewer / Quiz Modal --- */}
      {viewingResource && (
        <div className="fixed inset-0 z-50 bg-slate-900/95 flex flex-col animate-fade-in">
           {/* Modal Header */}
           <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900 text-white">
              <h3 className="font-bold flex items-center gap-2 truncate max-w-[70%]">
                 {viewingResource.type === 'Quiz' && <Brain className="w-5 h-5 text-blue-400" />}
                 {viewingResource.type === 'Video' && <PlayCircle className="w-5 h-5 text-blue-400" />}
                 {viewingResource.type === 'PDF' && <FileText className="w-5 h-5 text-blue-400" />}
                 {viewingResource.title}
              </h3>
              <button onClick={closeViewer} className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                 <X className="w-5 h-5" />
              </button>
           </div>

           {/* Modal Content */}
           <div className="flex-1 overflow-y-auto p-4 flex flex-col">
              
              {/* PDF Viewer Placeholder */}
              {viewingResource.type === 'PDF' && (
                 <div className="flex-1 bg-white rounded-lg flex flex-col items-center justify-center text-slate-400">
                    <FileText className="w-20 h-20 mb-4 text-slate-200" />
                    <p>正在加载 PDF 文档...</p>
                    <p className="text-xs mt-2">（此处为模拟预览，实际将调用 PDF.js 或 iframe）</p>
                 </div>
              )}

              {/* Video Player Placeholder */}
              {viewingResource.type === 'Video' && (
                 <div className="w-full aspect-video bg-black rounded-lg flex items-center justify-center relative group">
                    <PlayCircle className="w-20 h-20 text-white/50 group-hover:text-white transition-colors cursor-pointer" />
                    <div className="absolute bottom-4 left-4 text-white text-sm bg-black/50 px-2 py-1 rounded">
                       00:00 / 45:30
                    </div>
                 </div>
              )}

              {/* Quiz Interface */}
              {viewingResource.type === 'Quiz' && viewingResource.questions && (
                 <div className="flex-1 max-w-2xl mx-auto w-full h-full">
                    {!quizState.showResult ? (
                       <div className="bg-white rounded-2xl p-6 shadow-xl flex flex-col min-h-[500px]">
                          {/* Progress Bar */}
                          <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 overflow-hidden">
                             <div 
                                className="bg-blue-600 h-full transition-all duration-300 ease-out"
                                style={{ width: `${((quizState.currentQuestionIndex + 1) / viewingResource.questions.length) * 100}%` }}
                             />
                          </div>

                          {/* Header Info */}
                          <div className="flex justify-between items-center mb-6 text-sm text-slate-500">
                             <span className="font-mono font-bold text-slate-400">
                                Question {quizState.currentQuestionIndex + 1} <span className="text-slate-300">/ {viewingResource.questions.length}</span>
                             </span>
                             <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md text-xs font-bold">单选题</span>
                          </div>

                          {/* Question */}
                          <h4 className="text-lg font-bold text-slate-800 mb-8 leading-relaxed">
                             {viewingResource.questions[quizState.currentQuestionIndex].content}
                          </h4>

                          {/* Options */}
                          <div className="space-y-3 mb-6">
                             {viewingResource.questions[quizState.currentQuestionIndex].options.map(opt => {
                                const isSelected = quizState.selectedOptionId === opt.id;
                                const isCorrect = opt.id === viewingResource.questions![quizState.currentQuestionIndex].correctOptionId;
                                
                                let optionClass = "w-full p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between group ";
                                
                                if (quizState.isAnswered) {
                                   if (isCorrect) {
                                      optionClass += "bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm";
                                   } else if (isSelected && !isCorrect) {
                                      optionClass += "bg-red-50 border-red-500 text-red-700";
                                   } else {
                                      optionClass += "bg-white border-slate-100 opacity-50";
                                   }
                                } else {
                                   if (isSelected) {
                                      optionClass += "bg-blue-50 border-blue-500 text-blue-700 shadow-sm";
                                   } else {
                                      optionClass += "bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50";
                                   }
                                }

                                return (
                                   <button 
                                      key={opt.id}
                                      onClick={() => handleQuizAnswer(opt.id)}
                                      disabled={quizState.isAnswered}
                                      className={optionClass}
                                   >
                                      <div className="flex items-center gap-3">
                                         <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border ${
                                            quizState.isAnswered 
                                              ? (isCorrect ? 'bg-emerald-500 border-emerald-500 text-white' : (isSelected ? 'bg-red-500 border-red-500 text-white' : 'border-slate-300 text-slate-400'))
                                              : (isSelected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 text-slate-400 group-hover:border-blue-400 group-hover:text-blue-400')
                                         }`}>
                                            {opt.id}
                                         </span>
                                         <span className="font-medium text-sm sm:text-base">{opt.text}</span>
                                      </div>
                                      {quizState.isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />}
                                      {quizState.isAnswered && isSelected && !isCorrect && <X className="w-5 h-5 text-red-500 flex-shrink-0" />}
                                   </button>
                                )
                             })}
                          </div>

                          {/* Feedback & Next */}
                          <div className="mt-auto">
                             {quizState.isAnswered && (
                                <div className="mb-6 bg-indigo-50/50 p-5 rounded-xl border border-indigo-100 animate-fade-in-up shadow-sm">
                                   <div className="font-bold text-indigo-900 mb-3 flex items-center gap-2 text-sm">
                                      <div className="bg-indigo-100 text-indigo-600 p-1.5 rounded-lg">
                                        <Book className="w-4 h-4" /> 
                                      </div>
                                      答案解析
                                   </div>
                                   <div className="text-sm text-slate-700 leading-7 bg-white/60 p-3 rounded-lg border border-indigo-50">
                                      {viewingResource.questions[quizState.currentQuestionIndex].explanation}
                                   </div>
                                </div>
                             )}
                             
                             <button 
                                onClick={handleNextQuestion}
                                disabled={!quizState.isAnswered}
                                className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                                   quizState.isAnswered 
                                   ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95' 
                                   : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                }`}
                             >
                                {quizState.currentQuestionIndex < viewingResource.questions.length - 1 ? '下一题' : '查看结果'}
                                <ChevronRight className="w-4 h-4" />
                             </button>
                          </div>
                       </div>
                    ) : (
                       /* Result Screen */
                       <div className="bg-white rounded-2xl p-8 shadow-xl text-center animate-fade-in-up flex flex-col items-center justify-center min-h-[500px]">
                          <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-500 mb-6 border-4 border-white shadow-lg shadow-yellow-100">
                             <Trophy className="w-12 h-12" />
                          </div>
                          <h3 className="text-2xl font-bold text-slate-800 mb-2">
                             {quizState.score / viewingResource.questions.length >= 0.6 ? '太棒了!' : '继续加油!'}
                          </h3>
                          <p className="text-slate-500 mb-10">练习完成，请查收您的成绩单</p>
                          
                          <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-10">
                             <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100">
                                <div className="text-xs text-blue-400 mb-1 font-bold uppercase">正确率</div>
                                <div className="text-3xl font-extrabold text-blue-600">
                                   {Math.round((quizState.score / viewingResource.questions.length) * 100)}%
                                </div>
                             </div>
                             <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100">
                                <div className="text-xs text-emerald-400 mb-1 font-bold uppercase">答对/总题</div>
                                <div className="text-3xl font-extrabold text-emerald-600">
                                   {quizState.score} <span className="text-base text-emerald-400 font-medium">/ {viewingResource.questions.length}</span>
                                </div>
                             </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                             <button 
                                onClick={() => setQuizState(prev => ({...prev, currentQuestionIndex: 0, score: 0, showResult: false, isAnswered: false, selectedOptionId: null}))} 
                                className="flex-1 py-3.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl font-bold transition-colors"
                             >
                                再刷一次
                             </button>
                             <button 
                                onClick={closeViewer} 
                                className="flex-1 py-3.5 text-white bg-blue-600 hover:bg-blue-700 rounded-xl font-bold shadow-lg shadow-blue-200 transition-colors"
                             >
                                完成练习
                             </button>
                          </div>
                       </div>
                    )}
                 </div>
              )}
           </div>
        </div>
      )}

      {/* Sticky Header */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="px-4 h-14 flex items-center justify-between">
          <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-slate-50 active:bg-slate-100">
            <ChevronLeft className="w-6 h-6 text-slate-700" />
          </button>
          <div className="text-center">
             <span className="text-xs font-mono text-slate-400 block">{course.courseCode}</span>
             <span className="text-sm font-bold text-slate-800 block -mt-0.5 truncate max-w-[200px]">{course.courseName}</span>
          </div>
          <button 
             onClick={() => setIsStatusMenuOpen(!isStatusMenuOpen)}
             className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 transition-colors ${statusColors[currentStatus]}`}
          >
             {statusLabels[currentStatus]}
             <MoreVertical className="w-3 h-3" />
          </button>
        </div>

        {/* Status Dropdown */}
        {isStatusMenuOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsStatusMenuOpen(false)}></div>
            <div className="absolute right-4 top-14 bg-white shadow-xl rounded-xl border border-slate-100 p-2 w-40 z-20 animate-fade-in-down">
              <div className="text-xs text-slate-400 px-2 py-1 mb-1 uppercase">更改状态</div>
              <button onClick={() => handleStatusChange(CourseStatus.NOT_STARTED)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 flex items-center gap-2 text-sm text-slate-600">
                  <Circle className="w-4 h-4" /> 未开始
              </button>
              <button onClick={() => handleStatusChange(CourseStatus.PREPARING)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-amber-50 flex items-center gap-2 text-sm text-amber-600">
                  <Clock className="w-4 h-4" /> 备考中
              </button>
              <button onClick={() => handleStatusChange(CourseStatus.FAILED)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-red-50 flex items-center gap-2 text-sm text-red-600">
                  <X className="w-4 h-4" /> 未通过
              </button>
              <button onClick={() => handleStatusChange(CourseStatus.PASSED)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-emerald-50 flex items-center gap-2 text-sm text-emerald-600">
                  <CheckCircle className="w-4 h-4" /> 已通过
              </button>
            </div>
          </>
        )}

        {/* Tabs */}
        <div className="flex border-b border-slate-100 px-4 mt-2 overflow-x-auto hide-scrollbar">
          {tabs.map((tab, idx) => (
            <button
              key={tab}
              onClick={() => setActiveTab(idx as any)}
              className={`flex-1 py-3 text-sm font-medium relative whitespace-nowrap px-4 ${
                activeTab === idx ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              {tab}
              {activeTab === idx && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-blue-600 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5">
        
        {/* Tab 0: Exam Records & Tips */}
        {activeTab === 0 && (
          <div className="space-y-6 animate-fade-in">
             {/* Exam Tip Card */}
             <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 rounded-xl p-5 shadow-sm">
                <h3 className="text-indigo-900 font-bold mb-2 flex items-center gap-2">
                   <Brain className="w-5 h-5 text-indigo-600" /> 备考建议
                </h3>
                <p className="text-sm text-indigo-800/80 leading-relaxed">
                   {course.examTip || "暂无特定建议，请参考通用备考方法，多做真题，整理错题集。"}
                </p>
             </div>

             {/* Exam Records List */}
             <div>
                <div className="flex items-center justify-between mb-3">
                   <h3 className="font-bold text-slate-700">历史成绩</h3>
                   <button 
                      onClick={() => setShowAddRecord(!showAddRecord)}
                      className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-md shadow-blue-200 active:scale-95 transition-transform"
                   >
                      <Plus className="w-3 h-3" /> 添加记录
                   </button>
                </div>

                {showAddRecord && (
                   <form onSubmit={handleAddSubmit} className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4 animate-fade-in-down">
                      <div className="grid grid-cols-2 gap-3 mb-3">
                         <div>
                            <label className="text-xs text-slate-500 mb-1 block">考试日期 (YYYY-MM)</label>
                            <input 
                               type="month" 
                               required
                               value={newDate}
                               onChange={(e) => setNewDate(e.target.value)}
                               className="w-full text-sm p-2 rounded border border-slate-200 focus:border-blue-500 outline-none" 
                            />
                         </div>
                         <div>
                            <label className="text-xs text-slate-500 mb-1 block">分数</label>
                            <input 
                               type="number" 
                               min="0" max="100"
                               required
                               placeholder="0-100"
                               value={newScore}
                               onChange={(e) => setNewScore(e.target.value)}
                               className="w-full text-sm p-2 rounded border border-slate-200 focus:border-blue-500 outline-none" 
                            />
                         </div>
                      </div>
                      <div className="flex gap-2">
                         <button type="button" onClick={() => setShowAddRecord(false)} className="flex-1 py-2 text-sm text-slate-500 bg-white border border-slate-200 rounded-lg">取消</button>
                         <button type="submit" className="flex-1 py-2 text-sm text-white bg-blue-600 rounded-lg font-bold shadow-md shadow-blue-200">确认添加</button>
                      </div>
                   </form>
                )}

                <div className="space-y-3">
                   {course.progress?.records && course.progress.records.length > 0 ? (
                      [...course.progress.records].sort((a, b) => b.date.localeCompare(a.date)).map((record) => (
                         <div key={record.id} className="flex items-center justify-between bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
                            <div className="flex items-center gap-3">
                               <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${record.score >= 60 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-500'}`}>
                                  {record.score}
                               </div>
                               <div>
                                  <div className="text-sm font-bold text-slate-700">{record.date} 考期</div>
                                  <div className="text-xs text-slate-400">
                                     {record.score >= 60 ? '考试通过' : '未通过'}
                                  </div>
                               </div>
                            </div>
                            {record.score < 60 && (
                               <span className="text-xs text-red-500 bg-red-50 px-2 py-1 rounded">加油!</span>
                            )}
                         </div>
                      ))
                   ) : (
                      <div className="text-center py-8 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                         <Calendar className="w-8 h-8 mx-auto mb-2 opacity-20" />
                         <p className="text-sm">暂无考试记录</p>
                      </div>
                   )}
                </div>
             </div>
          </div>
        )}

        {/* Tab 1: Study Notes */}
        {activeTab === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm min-h-[400px] relative flex flex-col">
               <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
                  <div className="flex flex-col">
                     <h3 className="font-bold text-slate-700 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" /> 
                        我的学习笔记
                     </h3>
                     {lastSaved && (
                        <span className="text-[10px] text-slate-400 mt-1 ml-7">
                           上次保存: {lastSaved}
                        </span>
                     )}
                  </div>
                  {!isEditingNote ? (
                     <button 
                       onClick={() => setIsEditingNote(true)} 
                       className="text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors font-medium flex items-center gap-1"
                     >
                       <PenTool className="w-3 h-3" /> 编辑
                     </button>
                  ) : (
                     <div className="flex gap-2">
                        <button 
                           onClick={() => {
                              setIsEditingNote(false);
                           }} 
                           className="text-xs text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors font-medium"
                        >
                           完成
                        </button>
                        <button 
                           onClick={handleSaveNote} 
                           className="text-xs text-white bg-blue-600 px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm flex items-center gap-1"
                        >
                           <Save className="w-3 h-3" /> 保存
                        </button>
                     </div>
                  )}
               </div>
               
               {isEditingNote ? (
                  <textarea
                     className="flex-1 w-full p-4 text-sm text-slate-700 bg-yellow-50/30 rounded-lg border border-yellow-200 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100 outline-none resize-none leading-relaxed font-sans"
                     style={{ backgroundImage: 'linear-gradient(transparent 95%, #e5e7eb 95%)', backgroundSize: '100% 2em', lineHeight: '2em' }}
                     placeholder="在这里记录你的学习心得、重点难点、公式推导等..."
                     value={note}
                     onChange={(e) => setNote(e.target.value)}
                     autoFocus
                  />
               ) : (
                  <div className="flex-1 prose prose-sm max-w-none text-slate-600 leading-relaxed whitespace-pre-wrap overflow-y-auto px-1">
                     {note ? (
                        note
                     ) : (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-60">
                           <FileText className="w-12 h-12 mb-2" />
                           <p>暂无笔记，点击右上角开始记录...</p>
                        </div>
                     )}
                  </div>
               )}
            </div>
          </div>
        )}

        {/* Tab 2: Textbook */}
        {activeTab === 2 && (
          <div className="space-y-6 animate-fade-in">
            {/* Book Info Header */}
            <div className="flex gap-5">
              <div className="w-28 h-40 bg-slate-200 rounded shadow-md flex-shrink-0 relative overflow-hidden">
                 <img src={`https://picsum.photos/200/300?seed=${course.courseCode}`} alt="Book Cover" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/10"></div>
              </div>
              <div className="flex-1 py-1">
                <h3 className="font-bold text-slate-800 text-lg mb-2">{course.textbook.name}</h3>
                <div className="text-sm text-slate-500 space-y-1">
                  <p><span className="text-slate-400">作者：</span>{course.textbook.author}</p>
                  <p><span className="text-slate-400">出版社：</span>{course.textbook.publisher}</p>
                  <p><span className="text-slate-400">版次：</span>{course.textbook.edition}</p>
                </div>
                <div className="mt-4">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded">官方指定教材</span>
                </div>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              购买纸质教材
            </button>

            {/* Course Outline / Knowledge Points */}
            <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
               <div className="bg-slate-50 p-4 border-b border-slate-100 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-slate-700" />
                  <h3 className="font-bold text-slate-700">电子教材 · 核心考点</h3>
               </div>
               
               {course.outline ? (
                  <div className="divide-y divide-slate-50">
                     {course.outline.map((chapter) => (
                        <div 
                           key={chapter.id} 
                           onClick={() => handleChapterClick(chapter)}
                           className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                        >
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Chapter {chapter.idx}</span>
                              <div className="flex text-amber-400">
                                 {[...Array(chapter.importance)].map((_, i) => <span key={i}>★</span>)}
                              </div>
                           </div>
                           <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{chapter.title}</h4>
                           <div className="text-xs text-slate-400 mt-2 flex items-center gap-2">
                              <span>共 {chapter.points.length} 个考点</span>
                              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                              <span>{chapter.points.filter(p => p.isKey).length} 个高频</span>
                           </div>
                        </div>
                     ))}
                  </div>
               ) : (
                  <div className="p-8 text-center text-slate-400">
                     <p className="text-sm">该课程暂无电子考点大纲</p>
                     <p className="text-xs mt-1 opacity-60">请以纸质教材为准</p>
                  </div>
               )}
            </div>

            <div className="bg-amber-50 rounded-lg p-4 text-xs text-amber-800 leading-relaxed border border-amber-100">
               <p className="font-bold mb-1">💡 学习小贴士</p>
               {course.isMathOrLogic 
                 ? "这门课程属于逻辑/理科类，建议多做练习题，不要死记硬背。重点掌握公式推导和计算方法。"
                 : "这门课程属于文科类，建议通读全书建立框架，然后针对历年真题进行背诵。"
               }
            </div>
          </div>
        )}

        {/* Tab 3: Resources */}
        {activeTab === 3 && (
          <div className="space-y-3 animate-fade-in">
             <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-4 flex gap-3 items-center">
                 <div className="bg-blue-100 p-2 rounded-full">
                    <Layers className="w-4 h-4 text-blue-600" />
                 </div>
                 <div className="text-xs text-blue-800">
                    <span className="font-bold block">课程专属资源</span>
                    以下是为您精选的本课程学习资料
                 </div>
             </div>

             {course.resources && course.resources.length > 0 ? (
                course.resources.map((res) => (
                  <div key={res.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors group">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center 
                            ${res.type === 'PDF' ? 'bg-red-100 text-red-500' : 
                              res.type === 'Video' ? 'bg-blue-100 text-blue-500' : 
                              res.type === 'Quiz' ? 'bg-purple-100 text-purple-500' :
                              'bg-emerald-100 text-emerald-500'}`}>
                            {res.type === 'PDF' && <FileText className="w-5 h-5"/>}
                            {res.type === 'Video' && <PlayCircle className="w-5 h-5"/>}
                            {res.type === 'Note' && <Book className="w-5 h-5"/>}
                            {res.type === 'Quiz' && <Brain className="w-5 h-5"/>}
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{res.title}</h4>
                            <p className="text-xs text-slate-400">{res.type} · {res.size}</p>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {res.type === 'Quiz' ? (
                            <button 
                              onClick={() => handleStartQuiz(res)}
                              className="text-xs bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg font-bold shadow-md shadow-blue-200 hover:shadow-lg active:scale-95 transition-all flex items-center gap-1.5"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" /> 开始刷题
                            </button>
                        ) : res.type === 'Video' || res.type === 'PDF' ? (
                            <button 
                              onClick={() => setViewingResource(res)}
                              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1 text-xs"
                            >
                              <Eye className="w-4 h-4" /> <span className="hidden sm:inline">预览</span>
                            </button>
                        ) : (
                            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                              <Download className="w-5 h-5" />
                            </button>
                        )}
                      </div>
                  </div>
                ))
             ) : (
                <div className="flex flex-col items-center justify-center py-12 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl bg-slate-50/50">
                    <Layers className="w-10 h-10 mb-2 opacity-20" />
                    <p className="text-sm">该课程暂无在线资源</p>
                    <p className="text-xs mt-1 opacity-60">请尝试查看“考友圈”获取共享资料</p>
                </div>
             )}
          </div>
        )}

        {/* Tab 4: Community */}
        {activeTab === 4 && (
          <div className="space-y-4 animate-fade-in">
            {MOCK_COMMENTS.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                 <img src={comment.avatar} alt={comment.user} className="w-10 h-10 rounded-full object-cover border border-slate-100" />
                 <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                       <span className="text-sm font-semibold text-slate-700">{comment.user}</span>
                       <span className="text-xs text-slate-400">{comment.time}</span>
                    </div>
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-br-xl rounded-bl-xl rounded-tr-xl">
                      {comment.content}
                    </p>
                    <div className="flex items-center gap-4 mt-2 ml-1">
                       <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600">
                          <MessageCircle className="w-3.5 h-3.5" /> 回复
                       </button>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
