import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import RotateNotice from './components/common/RotateNotice';
import StudentLogin from './components/auth/StudentLogin';
import UnitDashboard from './components/dashboard/UnitDashboard';
import Lesson1 from './components/lessons/Lesson1';
import Lesson2 from './components/lessons/Lesson2';
import Lesson3 from './components/lessons/Lesson3';
import Lesson4 from './components/lessons/Lesson4';
import { getActiveStudentId, setActiveStudentId, getStudentData, saveStudentData } from './utils/storage';
import { sendToGoogleSheet } from './utils/sheetApi';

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

  useEffect(() => {
    // 차시 변경 또는 화면 전환 시 스크롤 최상단 초기화
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeLessonId]);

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

  const handleCompleteLesson = (lessonId, score, nextLessonId = null) => {
    if (!currentStudentId || !studentData) return;

    const updatedProgress = {
      ...studentData.lessonsProgress,
      [lessonId]: {
        completed: score >= 60 ? true : studentData.lessonsProgress[lessonId]?.completed || false,
        score: Math.max(score, studentData.lessonsProgress[lessonId]?.score || 0),
        tries: (studentData.lessonsProgress[lessonId]?.tries || 0) + 1
      }
    };

    const updatedData = {
      ...studentData,
      lessonsProgress: updatedProgress
    };

    saveStudentData(currentStudentId, updatedData);
    setStudentData(updatedData);

    // 차시 완료 시 구글 시트와 백그라운드 자동 동기화 (설정된 URL이 있을 경우)
    sendToGoogleSheet(updatedData, false).catch(err => console.log('Auto-sync notice:', err));

    if (nextLessonId) {
      setActiveLessonId(nextLessonId);
    } else {
      setActiveLessonId(null); // 대시보드로 돌아가기
    }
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
        ) : activeLessonId === 1 ? (
          <Lesson1
            onBack={() => setActiveLessonId(null)}
            onSelectLesson={(id) => setActiveLessonId(id)}
            onCompleteLesson={handleCompleteLesson}
          />
        ) : activeLessonId === 2 ? (
          <Lesson2
            onBack={() => setActiveLessonId(null)}
            onSelectLesson={(id) => setActiveLessonId(id)}
            onCompleteLesson={handleCompleteLesson}
          />
        ) : activeLessonId === 3 ? (
          <Lesson3
            onBack={() => setActiveLessonId(null)}
            onSelectLesson={(id) => setActiveLessonId(id)}
            onCompleteLesson={handleCompleteLesson}
          />
        ) : activeLessonId === 4 ? (
          <Lesson4
            onBack={() => setActiveLessonId(null)}
            onSelectLesson={(id) => setActiveLessonId(id)}
            onCompleteLesson={handleCompleteLesson}
          />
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
