import React from 'react';
import { ArrowLeft, BookOpen, Cpu, CheckSquare } from 'lucide-react';

export default function LessonContainer({
  lesson,
  currentLessonId,
  onSelectLesson,
  onBack,
  children,
  activeTab,
  setActiveTab
}) {
  const tabs = [
    { id: 'concept', label: '1단계: 개념 열기', icon: BookOpen },
    { id: 'practice', label: '2단계: 인터랙티브 실습', icon: Cpu },
    { id: 'quiz', label: '3단계: 형성평가 퀴즈', icon: CheckSquare }
  ];

  const allLessons = [
    { id: 1, label: '1차시: 문제 분해' },
    { id: 2, label: '2차시: 제어 구조' },
    { id: 3, label: '3차시: 변수·리스트' },
    { id: 4, label: '4차시: 디버깅' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 pb-12">
      {/* 최상단 차시 간 바로가기 내비게이션 바 */}
      <div className="flex items-center justify-between bg-white px-4 py-2.5 rounded-2xl border border-slate-200/80 shadow-sm mb-5">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>대시보드</span>
          </button>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">차시 바로가기:</span>
        </div>

        {/* 1~4차시 즉시 점프 탭 */}
        <div className="flex items-center space-x-1 sm:space-x-2">
          {allLessons.map((l) => {
            const isCurrent = currentLessonId === l.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onSelectLesson && onSelectLesson(l.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isCurrent
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-50 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 border border-slate-200/60'
                }`}
              >
                {l.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 차시 타이틀 & 3단계 탭 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{lesson.tag}</span>
            <span className="text-xs text-slate-400">· 권장 {lesson.duration}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{lesson.title}</h2>
        </div>

        {/* 3단계 탭 버튼 (태블릿 터치 친화적 44px 이상) */}
        <div className="flex bg-slate-200/80 p-1 rounded-2xl space-x-1 shrink-0 self-start sm:self-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 메인 차시 내용 */}
      <div className="min-h-[500px]">
        {children}
      </div>
    </div>
  );
}
