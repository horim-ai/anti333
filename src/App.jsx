import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import RotateNotice from './components/common/RotateNotice';
import StudentLogin from './components/auth/StudentLogin';
import UnitDashboard from './components/dashboard/UnitDashboard';
import { getActiveStudentId, setActiveStudentId, getStudentData, saveStudentData } from './utils/storage';

export default function App() {
  const [currentStudentId, setCurrentStudentId] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);

  useEffect(() => {
    // 이전 활성 세션 학번 복원
    const activeId = getActiveStudentId();
    if (activeId && activeId.length === 4) {
      setCurrentStudentId(activeId);
      const data = getStudentData(activeId);
      setStudentData(data);
    }
  }, []);

  const handleLogin = (studentId, studentName, isResume = true) => {
    setActiveStudentId(studentId);
    setCurrentStudentId(studentId);

    let data = getStudentData(studentId);
    if (!data || !isResume) {
      data = {
        studentId,
        studentName,
        createdAt: new Date().toISOString(),
        currentLesson: 1,
        lessonsProgress: {
          1: { completed: false, score: 0, tries: 0 },
          2: { completed: false, score: 0, tries: 0 },
          3: { completed: false, score: 0, tries: 0 },
          4: { completed: false, score: 0, tries: 0 }
        }
      };
      saveStudentData(studentId, data);
    } else {
      // 기존 데이터에 이름 업데이트
      data = {
        ...data,
        studentName: studentName || data.studentName || ''
      };
      saveStudentData(studentId, data);
    }
    setStudentData(data);
  };

  const handleLogout = () => {
    setActiveStudentId(null);
    setCurrentStudentId(null);
    setStudentData(null);
    setActiveLessonId(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* 세로 모드 회전 안내 */}
      <RotateNotice />

      {/* 상단 네비게이션 헤더 */}
      <Header
        studentId={currentStudentId}
        studentName={studentData?.studentName}
        onLogout={handleLogout}
      />

      {/* 메인 뷰포트 (최소 1024px 기준 가로 레이아웃) */}
      <main className="flex-1 w-full max-w-7xl mx-auto">
        {!currentStudentId ? (
          <StudentLogin onLogin={handleLogin} />
        ) : (
          <UnitDashboard
            studentData={studentData}
            onSelectLesson={(lessonId) => setActiveLessonId(lessonId)}
          />
        )}
      </main>
    </div>
  );
}
