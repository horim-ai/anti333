import React, { useState } from 'react';
import { Lock, X, Delete, ArrowRight, ShieldAlert } from 'lucide-react';

export default function TeacherAuthModal({ onSuccess, onClose }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleDigit = (d) => {
    if (pin.length < 4) {
      const next = pin + d;
      setPin(next);
      setError('');
      if (next.length === 4) {
        if (next === '1234') {
          onSuccess();
        } else {
          setError('비밀번호가 일치하지 않습니다.');
          setTimeout(() => setPin(''), 400);
        }
      }
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (pin === '1234') {
      onSuccess();
    } else {
      setError('비밀번호 4자리(1234)를 정확히 입력해주세요.');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-3xl max-w-sm w-full p-7 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-5">
          <div className="w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto mb-3">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">교사용 결과 페이지</h3>
          <p className="text-xs text-slate-500 mt-1">선생님 전용 비밀번호 4자리를 입력하세요.</p>
        </div>

        {/* PIN 점 표시 */}
        <div className="flex justify-center space-x-3 mb-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-extrabold transition-all ${
                pin[i]
                  ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                  : 'border-slate-200 bg-slate-50 text-slate-300'
              }`}
            >
              {pin[i] ? '●' : '·'}
            </div>
          ))}
        </div>

        {/* 키보드 직접 입력 지원 인풋 (숨김 또는 보조) */}
        <form onSubmit={handleSubmit} className="mb-3">
          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={pin}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, '').slice(0, 4);
              setPin(val);
              setError('');
              if (val.length === 4 && val === '1234') {
                onSuccess();
              } else if (val.length === 4) {
                setError('비밀번호가 일치하지 않습니다.');
                setTimeout(() => setPin(''), 400);
              }
            }}
            placeholder="키보드로 숫자 4자리 입력"
            autoFocus
            className="w-full h-10 px-3 rounded-xl border border-slate-200 text-center text-xs font-mono text-slate-700 outline-none focus:border-indigo-500"
          />
        </form>

        {error && (
          <div className="flex items-center justify-center space-x-1 text-rose-600 text-xs font-bold mb-3">
            <ShieldAlert className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {/* 터치 키패드 */}
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleDigit(num.toString())}
              className="h-12 rounded-xl bg-slate-100 hover:bg-indigo-50 active:scale-95 text-slate-800 text-lg font-bold transition-all border border-slate-200/70"
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => { setPin(''); setError(''); }}
            className="h-12 rounded-xl bg-slate-50 hover:bg-slate-200 text-slate-500 text-xs font-bold border border-slate-200"
          >
            초기화
          </button>
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="h-12 rounded-xl bg-slate-100 hover:bg-indigo-50 active:scale-95 text-slate-800 text-lg font-bold transition-all border border-slate-200/70"
          >
            0
          </button>
          <button
            type="button"
            onClick={() => { setPin(p => p.slice(0, -1)); setError(''); }}
            className="h-12 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 flex items-center justify-center border border-slate-200/70"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="w-full h-12 mt-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center space-x-1.5 shadow-md"
        >
          <span>확인 및 입장</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
