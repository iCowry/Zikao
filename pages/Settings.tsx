
import React, { useState, useEffect, useMemo } from 'react';
import { UserProfile, Province, Major, EnrolledMajor } from '../types';
import { User, MapPin, School, Book, Award, Settings, LogOut, Layers, GraduationCap, X, CheckCircle, UploadCloud } from '../components/Icons';

interface SettingsProps {
  currentUser: UserProfile;
  allUsers: UserProfile[];
  provinces: Province[];
  majors: Major[];
  onSwitchUser: (userId: string) => void;
  onUpdateProfile: (updatedProfile: UserProfile) => void;
}

export const SettingsPage: React.FC<SettingsProps> = ({ 
  currentUser, 
  allUsers, 
  provinces, 
  majors, 
  onSwitchUser,
  onUpdateProfile
}) => {
  // Local state for editing form
  const [editingProfile, setEditingProfile] = useState<UserProfile>(currentUser);
  const [isEditing, setIsEditing] = useState(false);
  
  // State for adding a new major
  const [isAddingMajor, setIsAddingMajor] = useState(false);
  const [newMajorProvince, setNewMajorProvince] = useState<string>(provinces[0]?.id || '');
  const [newMajorId, setNewMajorId] = useState<string>('');

  // Sync when currentUser changes from outside
  useEffect(() => {
    setEditingProfile(currentUser);
    setIsEditing(false);
    setIsAddingMajor(false);
  }, [currentUser]);

  // Update newMajorId when province changes to select the first available major
  useEffect(() => {
    const firstMajor = majors.find(m => m.id.startsWith(newMajorProvince));
    if (firstMajor) setNewMajorId(firstMajor.id);
    else setNewMajorId('');
  }, [newMajorProvince, majors]);

  const handleSave = () => {
    onUpdateProfile(editingProfile);
    setIsEditing(false);
  };

  const removeMajor = (indexToRemove: number) => {
    const updatedMajors = editingProfile.enrolledMajors.filter((_, idx) => idx !== indexToRemove);
    setEditingProfile({ ...editingProfile, enrolledMajors: updatedMajors });
  };

  const addMajor = () => {
    if (!newMajorId) return;
    // Check if already added
    if (editingProfile.enrolledMajors.some(m => m.majorId === newMajorId)) {
        alert('您已经添加了该专业');
        return;
    }
    const updatedMajors = [...editingProfile.enrolledMajors, { majorId: newMajorId, provinceId: newMajorProvince }];
    setEditingProfile({ ...editingProfile, enrolledMajors: updatedMajors });
    // Save immediately for better UX in this context, or let user click save top right? 
    // Let's defer to main save button if in edit mode, but if adding, it feels like an action.
    // However, to keep it consistent, we just update local state.
    setIsAddingMajor(false);
  };

  const availableMajorsForAdd = useMemo(() => 
    majors.filter(m => m.id.startsWith(newMajorProvince)),
    [majors, newMajorProvince]
  );

  return (
    <div className="pb-24 animate-fade-in bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white p-6 pb-8 rounded-b-[2.5rem] shadow-sm mb-6 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-10 opacity-5">
            <Settings className="w-32 h-32" />
         </div>
         <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 border-4 border-white shadow-lg">
               <User className="w-8 h-8" />
            </div>
            <div>
               <h1 className="text-2xl font-bold text-slate-800">{currentUser.nickname}</h1>
               <p className="text-slate-500 text-sm">自考伴侣 ID: {currentUser.id}</p>
            </div>
         </div>
      </div>

      <div className="px-4 space-y-6">
        
        {/* User Switcher Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <LogOut className="w-4 h-4" /> 切换用户
           </h3>
           <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
              {allUsers.map(user => (
                 <button 
                    key={user.id}
                    onClick={() => onSwitchUser(user.id)}
                    className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                       user.id === currentUser.id 
                       ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200' 
                       : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                 >
                    <div className={`w-2 h-2 rounded-full ${user.id === currentUser.id ? 'bg-white' : 'bg-slate-300'}`} />
                    {user.nickname}
                 </button>
              ))}
           </div>
        </div>

        {/* Profile Settings Form */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                 <Settings className="w-4 h-4" /> 报考设置
              </h3>
              {!isEditing ? (
                 <button onClick={() => setIsEditing(true)} className="text-xs text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors">
                    修改资料
                 </button>
              ) : (
                 <div className="flex gap-2">
                    <button onClick={() => { setIsEditing(false); setEditingProfile(currentUser); setIsAddingMajor(false); }} className="text-xs text-slate-500 font-bold px-2 py-1 hover:text-slate-700">
                       取消
                    </button>
                    <button onClick={handleSave} className="text-xs text-white font-bold bg-blue-600 px-3 py-1 rounded-full shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors">
                       保存
                    </button>
                 </div>
              )}
           </div>

           <div className="space-y-6">
              {/* Basic Info: Nickname */}
              <div className="flex flex-col gap-1">
                 <label className="text-xs text-slate-500 font-medium ml-1">用户昵称</label>
                 <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="p-2 bg-white rounded-lg text-slate-400">
                       <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                       {isEditing ? (
                          <input 
                             type="text" 
                             value={editingProfile.nickname} 
                             onChange={(e) => setEditingProfile({...editingProfile, nickname: e.target.value})}
                             className="w-full bg-transparent border-none p-0 text-sm font-semibold text-slate-700 focus:ring-0 placeholder-slate-300"
                             placeholder="请输入昵称"
                          />
                       ) : (
                          <div className="text-sm font-semibold text-slate-700">{currentUser.nickname}</div>
                       )}
                    </div>
                 </div>
              </div>

              {/* My Majors Section - List */}
              <div className="flex flex-col gap-3">
                 <div className="flex justify-between items-center ml-1">
                    <label className="text-xs text-slate-500 font-medium">我的专业</label>
                    {isEditing && !isAddingMajor && (
                        <button onClick={() => setIsAddingMajor(true)} className="text-xs text-blue-600 font-bold flex items-center gap-1">
                            + 添加专业
                        </button>
                    )}
                 </div>
                 
                 {/* List Existing Majors */}
                 <div className="space-y-3">
                    {editingProfile.enrolledMajors.map((enrolled, index) => {
                        const major = majors.find(m => m.id === enrolled.majorId);
                        if (!major) return null;
                        
                        // Calculate stats
                        const totalCredits = major.courses.reduce((sum, c) => sum + c.credits, 0);
                        const courseCount = major.courses.length;

                        return (
                            <div key={`${enrolled.majorId}-${index}`} className="bg-slate-50 rounded-xl p-4 border border-slate-200 relative group">
                                {isEditing && (
                                    <button 
                                        onClick={() => removeMajor(index)}
                                        className="absolute -right-2 -top-2 bg-red-100 text-red-500 p-1 rounded-full shadow-sm hover:bg-red-200 transition-colors z-10"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                )}
                                
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${major.level === '本科' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                                {major.level}
                                            </span>
                                            <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> {provinces.find(p => p.id === enrolled.provinceId)?.name}
                                            </span>
                                        </div>
                                        <h3 className="text-base font-bold text-slate-800">{major.name}</h3>
                                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                                            <School className="w-3 h-3" /> {major.university}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-slate-400">总学分</div>
                                        <div className="text-sm font-bold text-slate-700">{totalCredits}</div>
                                    </div>
                                </div>
                                <div className="mt-3 pt-3 border-t border-slate-200/50 flex justify-between text-xs text-slate-500">
                                    <span>共 {courseCount} 门课程</span>
                                    <span>含实践课 {major.courses.filter(c => c.courseName.includes('实践') || c.category === '实践课').length} 门</span>
                                </div>
                            </div>
                        );
                    })}

                    {/* Add Major Form */}
                    {isEditing && isAddingMajor && (
                        <div className="bg-blue-50/50 rounded-xl p-4 border border-blue-200 border-dashed animate-fade-in">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-xs font-bold text-blue-600">添加新专业</span>
                                <button onClick={() => setIsAddingMajor(false)} className="text-xs text-slate-400 hover:text-slate-600">取消</button>
                            </div>
                            
                            <div className="space-y-3">
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase font-bold mb-1 block">选择省份</label>
                                    <select 
                                        value={newMajorProvince}
                                        onChange={(e) => setNewMajorProvince(e.target.value)}
                                        className="w-full bg-white border border-slate-200 text-slate-700 text-xs rounded-lg p-2 outline-none focus:border-blue-500"
                                    >
                                        {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] text-slate-400 uppercase font-bold mb-1 block">选择专业</label>
                                    <select 
                                        value={newMajorId}
                                        onChange={(e) => setNewMajorId(e.target.value)}
                                        className="w-full bg-white border border-slate-200 text-slate-700 text-xs rounded-lg p-2 outline-none focus:border-blue-500"
                                    >
                                        {availableMajorsForAdd.map(m => (
                                            <option key={m.id} value={m.id}>
                                                [{m.level}] {m.name} - {m.university}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <button 
                                    onClick={addMajor}
                                    className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg hover:bg-blue-700 transition-colors mt-2"
                                >
                                    确认添加
                                </button>
                            </div>
                        </div>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
