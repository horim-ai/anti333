import React, { useState, useEffect } from 'react';
import Header from './components/common/Header';
import RotateNotice from './components/common/RotateNotice';
import StudentLogin from './components/auth/StudentLogin';
import UnitDashboard from './components/dashboard/UnitDashboard';
import Lesson1 from './components/lessons/Lesson1';
import Lesson2 from './components/lessons/Lesson2';
import Lesson3 from './components/lessons/Lesson3';
import Lesson4 from './components/lessons/Lesson4';
import TeacherAuthModal from './components/teacher/TeacherAuthModal';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import { setActiveStudentId, getStudentData, saveStudentData } from './utils/storage';
import { sendToGoogleSheet } from './utils/sheetApi';
import { sendToSupabase } from './utils/supabaseApi';

export default function App() {
  // 초기 입장 화면은 항상 학번과 이름을 입력하는 로그인 화면으로 시작
  const [currentStudentId, setCurrentStudentId] = useState(null);
  const [studentData, setStudentData] = useState(null);
  const [activeLessonId, setActiveLessonId] = useState(null);

  // 교사 결과 페이지 상태
  const [showTeacherAuth, setShowTeacherAuth] = useState(false);
  const [isTeacherView, setIsTeacherView] = useState(false);

  useEffect(() => {
    // 차시 변경 또는 화면 전환 시 스크롤 최상단 초기화
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeLessonId, isTeacherView, currentStudentId]);

  const handleLogin = (studentId, studentName, isResume = true) => {
    setActiveStudentId(studentId);
    setCurrentStudentId(studentId);
    setIsTeacherView(false);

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
    setIsTeacherView(false);
  };

  const handleCompleteLesson = (lessonId, score, nextLessonId = null, essay = null) => {
    if (!currentStudentId || !studentData) return;

    const updatedProgress = {
      ...studentData.lessonsProgress,
      [lessonId]: {
        completed: score >= 60 ? true : studentData.lessonsProgress[lessonId]?.completed || false,
        score: Math.max(score, studentData.lessonsProgress[lessonId]?.score || 0),
        tries: (studentData.lessonsProgress[lessonId]?.tries || 0) + 1,
        essay: essay || studentData.lessonsProgress[lessonId]?.essay || null
      }
    };

    const updatedData = {
      ...studentData,
      lessonsProgress: updatedProgress
    };

    saveStudentData(currentStudentId, updatedData);
    setStudentData(updatedData);

    // 차시 완료 시 구글 시트 및 Supabase 백그라운드 자동 동기화
    sendToGoogleSheet(updatedData, false).catch(err => console.log('Auto-sync sheet:', err));
    sendToSupabase(updatedData, false).catch(err => console.log('Auto-sync supabase:', err));

    if (nextLessonId) {
      setActiveLessonId(nextLessonId);
    } else {
      setActiveLessonId(null);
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
        onOpenTeacherPage={() => {
          if (isTeacherView) return;
          setShowTeacherAuth(true);
        }}
      />

      {/* 메인 뷰포트 (최소 1024px 기준 가로 레이아웃) */}
      <main className="flex-1 w-full max-w-7xl mx-auto">
        {isTeacherView ? (
          <TeacherDashboard
            onBack={() => setIsTeacherView(false)}
          />
        ) : !currentStudentId ? (
          <StudentLogin
            onLogin={handleLogin}
            onOpenTeacherPage={() => setShowTeacherAuth(true)}
          />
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

      {/* 교사 비밀번호 인증 모달 (1234) */}
      {showTeacherAuth && (
        <TeacherAuthModal
          onSuccess={() => {
            setShowTeacherAuth(false);
            setIsTeacherView(true);
          }}
          onClose={() => setShowTeacherAuth(false)}
        />
      )}
    </div>
  );
}
