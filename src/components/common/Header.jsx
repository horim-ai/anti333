import React, { useState, useEffect } from 'react';
import { LogOut, Monitor, BookOpen, User, Settings, BarChart3 } from 'lucide-react';
import TeacherSettingsModal from './TeacherSettingsModal';

export default function Header({ studentId, studentName, onLogout, onOpenTeacherPage }) {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shadow-sm sticky top-0 z-30 select-none">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-100">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">중학 정보</span>
              <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-md bg-amber-100 text-amber-800 border border-amber-200">호림T</span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-md bg-slate-100 text-slate-500">v0.6</span>
            </div>
            <h1 className="text-base sm:text-lg font-bold text-slate-800 leading-tight">알고리즘과 프로그래밍</h1>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* 해상도 모니터 뱃지 (1024x768, 1366x768 등 확인용) */}
          <div className="hidden md:flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium border border-slate-200">
            <Monitor className="w-3.5 h-3.5 text-slate-400" />
            <span>{windowSize.width} × {windowSize.height}</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700 font-bold ml-1">
              {windowSize.width >= 1366 ? '와이드' : windowSize.width >= 1024 ? '태블릿' : '축소'}
            </span>
          </div>

          {/* 학번 & 이름 표시 뱃지 */}
          {studentId && (
            <div className="flex items-center space-x-2 bg-indigo-50 border border-indigo-200/80 px-3.5 py-1.5 rounded-xl">
              <span className="text-xs text-indigo-600 font-medium">학번</span>
              <span className="text-sm font-extrabold text-indigo-900 tracking-wider">{studentId}</span>
              {studentName && (
                <>
                  <span className="text-indigo-300">|</span>
                  <span className="text-sm font-bold text-indigo-800 flex items-center space-x-1">
                    <User className="w-3.5 h-3.5 text-indigo-600 inline" />
                    <span>{studentName}</span>
                  </span>
                </>
              )}
            </div>
          )}

          {/* 교사 결과 페이지 진입 버튼 */}
          <button
            type="button"
            onClick={onOpenTeacherPage}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-colors"
            title="교사용 결과 조회 (비번 1234)"
          >
            <BarChart3 className="w-3.5 h-3.5 text-amber-600" />
            <span>교사 결과</span>
          </button>

          {/* 교사용 구글 시트 설정 버튼 */}
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="w-9 h-9 rounded-xl border border-slate-200 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 flex items-center justify-center transition-colors"
            title="교사용 구글 시트 연동 설정"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* 로그아웃 / 학번 변경 */}
          {studentId && (
            <button
              onClick={onLogout}
              className="flex items-center space-x-1 px-3 py-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 text-xs font-medium transition-colors"
              title="학생 변경 / 로그아웃"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">변경</span>
            </button>
          )}
        </div>
      </header>

      {/* 교사용 설정 모달 */}
      {showSettings && (
        <TeacherSettingsModal onClose={() => setShowSettings(false)} />
      )}
    </>
  );
}
