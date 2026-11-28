import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Cpu, CheckSquare, Award } from 'lucide-react';

export default function LessonContainer({ lesson, onBack, onCompleteLesson, children, activeTab, setActiveTab }) {
  const tabs = [
    { id: 'concept', label: '1단계: 개념 열기', icon: BookOpen },
    { id: 'practice', label: '2단계: 인터랙티브 실습', icon: Cpu },
    { id: 'quiz', label: '3단계: 형성평가 퀴즈', icon: CheckSquare }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 pb-12">
      {/* 상단 네비게이션 & 차시 타이틀 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors shadow-sm"
            title="대시보드로 돌아가기"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">{lesson.tag}</span>
              <span className="text-xs text-slate-400">· 권장 {lesson.duration}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{lesson.title}</h2>
          </div>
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
