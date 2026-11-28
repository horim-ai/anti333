import React, { useState } from 'react';
import { Delete, ArrowRight, ShieldCheck, RefreshCw, KeyRound } from 'lucide-react';
import { getStudentData } from '../../utils/storage';

export default function StudentLogin({ onLogin }) {
  const [digits, setDigits] = useState('');
  const [error, setError] = useState('');
  const [prevDataPrompt, setPrevDataPrompt] = useState(null);

  const handleKeyClick = (val) => {
    if (digits.length < 4) {
      const next = digits + val;
      setDigits(next);
      setError('');
      if (next.length === 4) {
        checkExistingData(next);
      }
    }
  };

  const handleDelete = () => {
    setDigits(prev => prev.slice(0, -1));
    setError('');
    setPrevDataPrompt(null);
  };

  const handleClear = () => {
    setDigits('');
    setError('');
    setPrevDataPrompt(null);
  };

  const checkExistingData = (studentId) => {
    const existing = getStudentData(studentId);
    if (existing && existing.lastUpdatedAt) {
      setPrevDataPrompt(existing);
    }
  };

  const handleConfirmLogin = (isResume = true) => {
    if (digits.length !== 4) {
      setError('4자리 학번을 모두 입력해주세요.');
      return;
    }
    onLogin(digits, isResume);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-6 bg-gradient-to-br from-slate-100 via-indigo-50/40 to-slate-200">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-8 bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/80 p-8 sm:p-10">
        
        {/* 좌측 안내 영역 */}
        <div className="md:col-span-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-8">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-semibold mb-4">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>개인정보 안심 보호</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              학번 4자리를<br />입력해 주세요
            </h2>
            <p className="mt-4 text-slate-500 text-sm leading-relaxed">
              이름이나 다른 개인정보는 일체 받지 않습니다. 오직 <strong>학번 4자리</strong>(예: 1학년 2반 5번 → <code className="bg-slate-100 text-indigo-700 px-1.5 py-0.5 rounded font-mono font-bold">1205</code>)로 학습 진도와 점수를 안전하게 보관합니다.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex items-center space-x-3 text-xs text-slate-400">
              <KeyRound className="w-4 h-4 text-slate-400 shrink-0" />
              <span>태블릿 터치 화면 및 일반 키보드 모두 지원합니다.</span>
            </div>
          </div>
        </div>

        {/* 우측 학번 입력 & 키패드 영역 */}
        <div className="md:col-span-7 flex flex-col items-center justify-center pl-0 md:pl-4">
          {/* 4자리 입력 박스 디스플레이 */}
          <div className="flex justify-center items-center space-x-3 mb-6">
            {[0, 1, 2, 3].map((index) => {
              const char = digits[index] || '';
              const isCurrent = digits.length === index;
              return (
                <div
                  key={index}
                  className={`w-16 h-20 rounded-2xl border-2 flex items-center justify-center text-3xl font-extrabold transition-all duration-200 ${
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
            <p className="text-rose-500 text-sm font-medium mb-3 animate-bounce">
              {error}
            </p>
          )}

          {/* 이전 기록 감지 팝업 메시지 */}
          {prevDataPrompt && (
            <div className="w-full max-w-sm mb-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              <div className="flex items-center space-x-2 font-bold mb-1">
                <RefreshCw className="w-4 h-4 text-amber-600" />
                <span>이전 학습 이력이 있습니다!</span>
              </div>
              <p className="text-amber-800 mb-3">
                최근 완료 차시 및 저장된 퀴즈 점수가 존재합니다. 이어하시겠습니까?
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleConfirmLogin(true)}
                  className="py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold transition-colors"
                >
                  이어하기
                </button>
                <button
                  onClick={() => handleConfirmLogin(false)}
                  className="py-2 px-3 rounded-xl bg-white hover:bg-amber-100 text-amber-800 border border-amber-300 font-semibold transition-colors"
                >
                  처음부터
                </button>
              </div>
            </div>
          )}

          {/* 대형 온스크린 터치 키패드 (48px 이상 터치 타깃 보장) */}
          <div className="w-full max-w-sm grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleKeyClick(num.toString())}
                className="h-14 rounded-2xl bg-slate-100 hover:bg-indigo-50 active:bg-indigo-100 active:scale-95 text-slate-800 hover:text-indigo-700 text-2xl font-bold transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="h-14 rounded-2xl bg-slate-50 hover:bg-slate-200 active:scale-95 text-slate-500 text-sm font-bold transition-all flex items-center justify-center border border-slate-200"
            >
              전체삭제
            </button>
            <button
              type="button"
              onClick={() => handleKeyClick('0')}
              className="h-14 rounded-2xl bg-slate-100 hover:bg-indigo-50 active:bg-indigo-100 active:scale-95 text-slate-800 hover:text-indigo-700 text-2xl font-bold transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="h-14 rounded-2xl bg-slate-100 hover:bg-rose-50 active:bg-rose-100 active:scale-95 text-slate-600 hover:text-rose-600 transition-all flex items-center justify-center border border-slate-200/80 shadow-sm"
              title="한 글자 지우기"
            >
              <Delete className="w-6 h-6" />
            </button>
          </div>

          {/* 시작 버튼 */}
          {!prevDataPrompt && (
            <button
              type="button"
              onClick={() => handleConfirmLogin(true)}
              disabled={digits.length !== 4}
              className={`w-full max-w-sm mt-5 h-14 rounded-2xl flex items-center justify-center space-x-2 text-lg font-bold transition-all ${
                digits.length === 4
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
