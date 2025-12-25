
import React, { useState, useMemo, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { CourseDetail } from './pages/CourseDetail';
import { Calendar } from './pages/Calendar';
import { SettingsPage } from './pages/Settings';
import { MajorLibrary } from './pages/MajorLibrary';
import { MajorDetail } from './pages/MajorDetail';
import { PaperLibrary } from './pages/PaperLibrary';
import { Course, CourseStatus, ViewState, UserProfile, Major, UserCourseProgress, ExamRecord } from './types';
import { INITIAL_USERS, INITIAL_USER_PROGRESS, MAJORS, TIMELINES, PROVINCES } from './data';

export default function App() {
  const [activeView, setActiveView] = useState<ViewState>('DASHBOARD');
  
  // -- State for Users and Progress --
  const [users, setUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>(INITIAL_USERS[0].id);
  // Updated type for complex progress
  const [userProgress, setUserProgress] = useState<Record<string, Record<string, UserCourseProgress>>>(INITIAL_USER_PROGRESS);
  
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [selectedMajorId, setSelectedMajorId] = useState<string | null>(null);

  // -- Derived Data --
  const currentUser = users.find(u => u.id === currentUserId) || users[0];
  
  const [activeMajorId, setActiveMajorId] = useState<string>(
    currentUser.enrolledMajors[0]?.majorId || ''
  );

  useEffect(() => {
    const isEnrolled = currentUser.enrolledMajors.some(m => m.majorId === activeMajorId);
    if (!isEnrolled && currentUser.enrolledMajors.length > 0) {
      setActiveMajorId(currentUser.enrolledMajors[0].majorId);
    }
  }, [currentUser, activeMajorId]);

  const currentMajor = MAJORS.find(m => m.id === activeMajorId);
  const activeEnrolledMajor = currentUser.enrolledMajors.find(m => m.majorId === activeMajorId);
  const currentProvinceId = activeEnrolledMajor?.provinceId || 'ZJ';
  const currentTimeline = TIMELINES[currentProvinceId] || [];

  // Merge static course data with user progress for the ACTIVE major
  const activeCourses: Course[] = useMemo(() => {
    if (!currentMajor) return [];
    
    const progressMap = userProgress[currentUserId] || {};
    
    return currentMajor.courses.map(course => {
       const userP = progressMap[course.courseCode];
       return {
         ...course,
         // Inject the full progress object
         progress: userP || { status: CourseStatus.NOT_STARTED, records: [] }
       };
    });
  }, [currentMajor, userProgress, currentUserId]);

  // -- Handlers --

  const handleCourseClick = (course: Course) => {
    setSelectedCourseId(course.courseCode);
    setActiveView('COURSE_DETAIL');
  };

  const handleMajorClick = (major: Major) => {
    setSelectedMajorId(major.id);
    setActiveView('MAJOR_DETAIL');
  };

  const handleBackFromDetail = () => {
    setSelectedCourseId(null);
    if (activeView === 'COURSE_DETAIL' && selectedMajorId && !activeCourses.find(c => c.courseCode === selectedCourseId)) {
        setActiveView('MAJOR_DETAIL');
    } else {
        setActiveView('DASHBOARD');
    }
  };

  const handleBackFromMajorDetail = () => {
    setSelectedMajorId(null);
    setActiveView('MAJOR_LIB');
  };

  const handleStatusUpdate = (courseCode: string, newStatus: CourseStatus) => {
    setUserProgress(prev => {
      const userP = prev[currentUserId] || {};
      const courseP = userP[courseCode] || { records: [] };
      return {
        ...prev,
        [currentUserId]: {
          ...userP,
          [courseCode]: { ...courseP, status: newStatus }
        }
      };
    });
  };

  const handleAddExamRecord = (courseCode: string, record: ExamRecord) => {
    setUserProgress(prev => {
      const userP = prev[currentUserId] || {};
      const courseP = userP[courseCode] || { status: CourseStatus.NOT_STARTED, records: [] };
      
      const newRecords = [...courseP.records, record];
      // Auto-update max score
      const maxScore = Math.max(...newRecords.map(r => r.score));
      // Auto-update status if passed
      let newStatus = courseP.status;
      if (record.score >= 60) newStatus = CourseStatus.PASSED;
      else if (record.score < 60 && newStatus !== CourseStatus.PASSED) newStatus = CourseStatus.FAILED;

      return {
        ...prev,
        [currentUserId]: {
          ...userP,
          [courseCode]: { 
             ...courseP, 
             records: newRecords,
             score: maxScore,
             status: newStatus
          }
        }
      };
    });
  };

  const handleSwitchUser = (userId: string) => {
    setCurrentUserId(userId);
    const newUser = users.find(u => u.id === userId);
    if (newUser && newUser.enrolledMajors.length > 0) {
      setActiveMajorId(newUser.enrolledMajors[0].majorId);
    }
    setSelectedCourseId(null);
    setSelectedMajorId(null);
    setActiveView('DASHBOARD'); 
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setUsers(prev => prev.map(u => u.id === updatedProfile.id ? updatedProfile : u));
    if (!updatedProfile.enrolledMajors.find(m => m.majorId === activeMajorId)) {
       if (updatedProfile.enrolledMajors.length > 0) {
          setActiveMajorId(updatedProfile.enrolledMajors[0].majorId);
       } else {
          setActiveMajorId('');
       }
    }
  };

  const selectedCourse = activeCourses.find(c => c.courseCode === selectedCourseId) 
    || MAJORS.flatMap(m => m.courses).find(c => c.courseCode === selectedCourseId);

  const selectedMajor = MAJORS.find(m => m.id === selectedMajorId);

  return (
    <Layout 
      activeView={activeView} 
      onNavigate={setActiveView} 
      showNav={activeView !== 'COURSE_DETAIL' && activeView !== 'MAJOR_DETAIL'}
    >
      {activeView === 'DASHBOARD' && (
        <Dashboard 
          courses={activeCourses} 
          userProfile={currentUser}
          currentMajor={currentMajor}
          activeMajorId={activeMajorId}
          onSwitchActiveMajor={setActiveMajorId}
          onCourseClick={handleCourseClick} 
        />
      )}
      
      {activeView === 'CALENDAR' && (
        <Calendar events={currentTimeline} />
      )}

      {activeView === 'MAJOR_LIB' && (
        <MajorLibrary 
           majors={MAJORS}
           provinces={PROVINCES}
           onMajorClick={handleMajorClick}
        />
      )}

      {activeView === 'MAJOR_DETAIL' && selectedMajor && (
        <MajorDetail 
           major={selectedMajor}
           onBack={handleBackFromMajorDetail}
           onCourseClick={handleCourseClick}
        />
      )}

      {activeView === 'PAPER_LIB' && (
        <PaperLibrary />
      )}

      {activeView === 'SETTINGS' && (
        <SettingsPage 
           currentUser={currentUser}
           allUsers={users}
           provinces={PROVINCES}
           majors={MAJORS}
           onSwitchUser={handleSwitchUser}
           onUpdateProfile={handleUpdateProfile}
        />
      )}

      {activeView === 'COURSE_DETAIL' && selectedCourse && (
        <CourseDetail 
          course={selectedCourse} 
          onBack={handleBackFromDetail}
          onStatusUpdate={handleStatusUpdate}
          onAddRecord={handleAddExamRecord}
        />
      )}
    </Layout>
  );
}
