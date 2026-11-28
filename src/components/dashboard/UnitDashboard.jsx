import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Lock, ArrowRight, Sparkles, Award, Star, Unlock } from 'lucide-react';
import FinalReportModal from './FinalReportModal';

export default function UnitDashboard({ studentData, onSelectLesson }) {
  const [showFinalReport, setShowFinalReport] = useState(false);
  const [unlockAll, setUnlockAll] = useState(false); // 교사용 전체 열기 토글

  const lessonsProgress = studentData?.lessonsProgress || {
    1: { completed: false, score: 0 },
    2: { completed: false, score: 0 },
    3: { completed: false, score: 0 },
    4: { completed: false, score: 0 }
  };

  const lessons = [
    {
      id: 1,
      title: "1차시: 문제 분해와 알고리즘",
      desc: "문제를 작은 단계로 쪼개고 순서도로 명확하게 표현해 봅니다.",
      tag: "핵심 기초",
      duration: "15분",
      isUnlocked: true,
      isCompleted: lessonsProgress[1]?.completed || false,
      score: lessonsProgress[1]?.score || 0
    },
    {
      id: 2,
      title: "2차시: 순차·선택·반복 구조",
      desc: "로봇을 탈출시키는 명령 블록을 통해 3대 제어 구조를 탐험합니다.",
      tag: "블록 실습",
      duration: "15분",
      isUnlocked: unlockAll || lessonsProgress[1]?.completed || false,
      isCompleted: lessonsProgress[2]?.completed || false,
      score: lessonsProgress[2]?.score || 0
    },
    {
      id: 3,
      title: "3차시: 변수와 리스트",
      desc: "데이터를 담는 상자와 순서가 있는 사물함(목록)을 시뮬레이션합니다.",
      tag: "데이터 조작",
      duration: "15분",
      isUnlocked: unlockAll || lessonsProgress[2]?.completed || false,
      isCompleted: lessonsProgress[3]?.completed || false,
      score: lessonsProgress[3]?.score || 0
    },
    {
      id: 4,
      title: "4차시: 프로그램 설계와 디버깅",
      desc: "버그가 있는 프로그램을 찾아서 직접 디버깅하고 완성합니다.",
      tag: "문제 해결",
      duration: "15분",
      isUnlocked: unlockAll || lessonsProgress[3]?.completed || false,
      isCompleted: lessonsProgress[4]?.completed || false,
      score: lessonsProgress[4]?.score || 0
    }
  ];

  const completedCount = lessons.filter(l => l.isCompleted).length;
  const isAllCompleted = completedCount === 4;

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* 학생 환영 및 진도 요약 카드 */}
      <div className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-indigo-100 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-mono font-bold">[{studentData?.studentId}]</span>
            {studentData?.studentName && (
              <>
                <span>·</span>
                <span className="font-bold">{studentData.studentName} 학생</span>
              </>
            )}
            <span>학습 공간</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {studentData?.studentName ? `${studentData.studentName} 학생, 환영합니다!` : '알고리즘과 프로그래밍 단원에 오신 것을 환영합니다!'}
          </h2>
          <p className="mt-2 text-indigo-100 text-sm max-w-xl leading-relaxed">
            총 4개의 차시로 구성된 인터랙티브 단원 학습입니다. 태블릿 화면에서 직접 블록을 조작하고 퀴즈를 풀며 컴퓨팅 사고력을 키워보세요.
          </p>
        </div>

        {/* 종합 진도 뱃지 및 최종 리포트 버튼 */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col items-center sm:items-start shrink-0">
          <div className="flex items-center space-x-3 mb-2">
            <Award className="w-6 h-6 text-amber-300" />
            <div className="text-sm font-extrabold text-white">
              학습 완료 진도: {completedCount} / 4 차시
            </div>
          </div>
          <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden mb-3">
            <div
              className="bg-emerald-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / 4) * 100}%` }}
            ></div>
          </div>
          
          <button
            type="button"
            onClick={() => setShowFinalReport(true)}
            className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs shadow-md shadow-amber-900/20 transition-all flex items-center justify-center space-x-1"
          >
            <Award className="w-3.5 h-3.5" />
            <span>{isAllCompleted ? '🎉 최종 성취 리포트 보기' : '과제 제출 코드 확인'}</span>
          </button>
        </div>
      </div>

      {/* 차시 목록 헤더 & 교사용 전체 해제 토글 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800">단원 학습 차시 목록</h3>
          <p className="text-sm text-slate-500 mt-0.5">1차시부터 순서대로 학습을 완료해 보세요.</p>
        </div>
        
        {/* 교사/자율용 전체 잠금 해제 토글 */}
        <button
          type="button"
          onClick={() => setUnlockAll(!unlockAll)}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
            unlockAll
              ? 'bg-amber-100 border-amber-300 text-amber-900'
              : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
          }`}
          title="수업 중 원하는 차시를 바로 열 수 있는 교사용 모드입니다."
        >
          <Unlock className="w-3.5 h-3.5" />
          <span>{unlockAll ? '전체 차시 열림(교사모드)' : '순차 잠금 해제 모드'}</span>
        </button>
      </div>

      {/* 차시 카드 그리드 (태블릿 2열 반응형) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson) => {
          return (
            <div
              key={lesson.id}
              className={`rounded-3xl p-6 border transition-all duration-200 flex flex-col justify-between ${
                lesson.isCompleted
                  ? 'bg-emerald-50/40 border-emerald-300 shadow-sm'
                  : lesson.isUnlocked
                  ? 'bg-white border-indigo-200 shadow-md shadow-indigo-50/50 hover:border-indigo-400 hover:shadow-lg'
                  : 'bg-slate-50/70 border-slate-200/80 opacity-75'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    lesson.isCompleted
                      ? 'bg-emerald-100 text-emerald-800'
                      : lesson.isUnlocked
                      ? 'bg-indigo-50 text-indigo-600 border border-indigo-100'
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {lesson.tag} · {lesson.duration}
                  </span>

                  {lesson.isCompleted ? (
                    <div className="flex items-center space-x-1 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-xl text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>완료 ({lesson.score}점)</span>
                    </div>
                  ) : lesson.isUnlocked ? (
                    <span className="flex items-center space-x-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg">
                      <span>학습 가능</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-1 text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                      <Lock className="w-3.5 h-3.5" />
                      <span>이전 차시 완료 후 오픈</span>
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-bold text-slate-900 mb-2">{lesson.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{lesson.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  {lesson.isCompleted ? (
                    <div className="flex space-x-1">
                      {[...Array(lesson.score >= 90 ? 3 : lesson.score >= 60 ? 2 : 1)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 font-medium">
                      {lesson.isUnlocked ? '터치하여 바로 시작' : '잠금 상태'}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  disabled={!lesson.isUnlocked}
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`h-11 px-5 rounded-xl font-bold text-sm flex items-center space-x-1.5 transition-all ${
                    lesson.isCompleted
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                      : lesson.isUnlocked
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm active:scale-95'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <span>{lesson.isCompleted ? '다시 학습' : '학습 시작'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 최종 성취 리포트 모달 */}
      {showFinalReport && (
        <FinalReportModal
          studentData={studentData}
          onClose={() => setShowFinalReport(false)}
        />
      )}
    </div>
  );
}
