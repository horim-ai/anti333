import React, { useState } from 'react';
import { Delete, ArrowRight, RefreshCw, Sparkles, User, Hash, GraduationCap, Lock } from 'lucide-react';
import { getStudentData } from '../../utils/storage';

export default function StudentLogin({ onLogin, onOpenTeacherPage }) {
  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [error, setError] = useState('');
  const [prevDataPrompt, setPrevDataPrompt] = useState(null);

  // 학번 숫자 클릭 핸들러
  const handleKeyClick = (val) => {
    if (studentId.length < 4) {
      const next = studentId + val;
      setStudentId(next);
      setError('');
      if (next.length === 4) {
        checkExistingData(next);
      }
    }
  };

  const handleDelete = () => {
    setStudentId(prev => prev.slice(0, -1));
    setError('');
    setPrevDataPrompt(null);
  };

  const handleClear = () => {
    setStudentId('');
    setError('');
    setPrevDataPrompt(null);
  };

  const checkExistingData = (id) => {
    const existing = getStudentData(id);
    if (existing && existing.lastUpdatedAt) {
      setPrevDataPrompt(existing);
      if (existing.studentName && !studentName) {
        setStudentName(existing.studentName);
      }
    }
  };

  const handleConfirmLogin = (isResume = true) => {
    if (studentId.length !== 4) {
      setError('4자리 학번을 정확히 입력해주세요.');
      return;
    }
    const trimmedName = studentName.trim();
    if (!trimmedName || trimmedName.length < 2) {
      setError('학생 이름을 2글자 이상 입력해주세요.');
      return;
    }
    onLogin(studentId, trimmedName, isResume);
  };

  const isFormValid = studentId.length === 4 && studentName.trim().length >= 2;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 bg-gradient-to-br from-slate-100 via-indigo-50/40 to-slate-200">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-8 sm:p-10 relative">
        
        {/* 우측 상단 버전 표시 뱃지 */}
        <div className="absolute top-6 right-8 hidden sm:flex items-center space-x-1.5 text-xs text-slate-400 font-mono font-semibold">
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          <span>v1.0</span>
        </div>

        {/* 좌측 안내 및 이름 입력 영역 */}
        <div className="md:col-span-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-8">
          <div>
            {/* 호림T 수업 안내 뱃지 */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-extrabold mb-4 shadow-sm">
              <GraduationCap className="w-4 h-4 text-indigo-600" />
              <span>👨‍🏫 호림T와 함께하는 정보 수업</span>
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              학번과 이름을<br />입력해 주세요
            </h2>
            <p className="mt-3 text-slate-500 text-sm leading-relaxed">
              호림T와 함께 알고리즘과 프로그래밍을 재미있게 배워봐요! <strong>4자리 학번</strong>과 <strong>이름</strong>을 입력하면 진도와 점수가 안전하게 보관됩니다.
            </p>

            {/* 학생 이름 입력 필드 */}
            <div className="mt-6">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <User className="w-4 h-4 text-indigo-600" />
                <span>학생 이름</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    setError('');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && isFormValid) {
                      handleConfirmLogin(true);
                    }
                  }}
                  placeholder="예: 홍길동"
                  maxLength={10}
                  className="w-full h-13 px-4 rounded-2xl border-2 border-slate-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100 text-slate-800 font-bold text-lg placeholder-slate-400 outline-none transition-all"
                />
              </div>
              <span className="text-[11px] text-slate-400 mt-1.5 block">
                * 성과 이름을 정확히 입력해 주세요 (2~10자)
              </span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>지도교사: 호림T</span>
              <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded">v1.0</span>
            </div>
            <button
              type="button"
              onClick={onOpenTeacherPage}
              className="flex items-center space-x-1 text-slate-500 hover:text-indigo-700 font-bold transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>교사 결과 보기</span>
            </button>
          </div>
        </div>

        {/* 우측 4자리 학번 입력 & 키패드 영역 */}
        <div className="md:col-span-7 flex flex-col items-center justify-center pl-0 md:pl-4">
          
          <div className="w-full max-w-sm mb-2 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
              <Hash className="w-4 h-4 text-indigo-600" />
              <span>4자리 학번</span>
            </span>
            <span className="text-xs text-slate-400">숫자 4자리</span>
          </div>

          {/* 4자리 입력 박스 디스플레이 */}
          <div className="flex justify-center items-center space-x-3 mb-5">
            {[0, 1, 2, 3].map((index) => {
              const char = studentId[index] || '';
              const isCurrent = studentId.length === index;
              return (
                <div
                  key={index}
                  className={`w-16 h-18 rounded-2xl border-2 flex items-center justify-center text-3xl font-extrabold transition-all duration-200 ${
                    char
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-900 shadow-sm'
                      : isCurrent
                      ? 'border-indigo-400 ring-4 ring-indigo-100 bg-white'
                      : 'border-slate-200 bg-slate-50 text-slate-300'
                  }`}
                >
                  {char || '·'}
                </div>
              );
            })}
          </div>

          {/* 에러 메시지 */}
          {error && (
            <p className="text-rose-500 text-xs font-bold mb-3 animate-bounce">
              {error}
            </p>
          )}

          {/* 이전 기록 감지 팝업 메시지 */}
          {prevDataPrompt && (
            <div className="w-full max-w-sm mb-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              <div className="flex items-center space-x-2 font-bold mb-1">
                <RefreshCw className="w-4 h-4 text-amber-600" />
                <span>기존 학습 이력이 있습니다! ({prevDataPrompt.studentName || '이름 없음'})</span>
              </div>
              <p className="text-amber-800 mb-2">
                이전 점수와 진도를 이어하시겠습니까?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleConfirmLogin(true)}
                  className="py-1.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold transition-colors"
                >
                  이어하기
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirmLogin(false)}
                  className="py-1.5 px-3 rounded-xl bg-white hover:bg-amber-100 text-amber-800 border border-amber-300 font-semibold transition-colors"
                >
                  새로하기
                </button>
              </div>
            </div>
          )}

          {/* 대형 온스크린 터치 키패드 (48px 이상 터치 타깃 보장) */}
          <div className="w-full max-w-sm grid grid-cols-3 gap-2.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKeyClick(num.toString())}
                className="h-13 rounded-2xl bg-slate-100 hover:bg-indigo-50 active:bg-indigo-100 active:scale-95 text-slate-800 hover:text-indigo-700 text-xl font-bold transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="h-13 rounded-2xl bg-slate-50 hover:bg-slate-200 active:scale-95 text-slate-500 text-xs font-bold transition-all flex items-center justify-center border border-slate-200"
            >
              전체삭제
            </button>
            <button
              type="button"
              onClick={() => handleKeyClick('0')}
              className="h-13 rounded-2xl bg-slate-100 hover:bg-indigo-50 active:bg-indigo-100 active:scale-95 text-slate-800 hover:text-indigo-700 text-xl font-bold transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="h-13 rounded-2xl bg-slate-100 hover:bg-rose-50 active:bg-rose-100 active:scale-95 text-slate-600 hover:text-rose-600 transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
              title="한 글자 지우기"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          {/* 시작 버튼 */}
          {!prevDataPrompt && (
            <button
              type="button"
              onClick={() => handleConfirmLogin(true)}
              disabled={!isFormValid}
              className={`w-full max-w-sm mt-4 h-13 rounded-2xl flex items-center justify-center space-x-2 text-base font-bold transition-all ${
                isFormValid
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 active:scale-[0.98]'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span>학습 시작하기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
