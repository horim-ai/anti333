import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw, Award, PlayCircle } from 'lucide-react';

export default function QuizSection({ quizzes, nextLessonId, onComplete }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState({});

  const handleSelect = (qIndex, oIndex) => {
    if (submitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [qIndex]: oIndex
    }));
  };

  const handleToggleHint = (qIndex) => {
    setShowExplanation(prev => ({
      ...prev,
      [qIndex]: !prev[qIndex]
    }));
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length < quizzes.length) {
      alert('모든 문제를 선택해 주세요!');
      return;
    }
    setSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setShowExplanation({});
  };

  // 점수 계산 (100점 만점 기준)
  const correctCount = quizzes.filter((q, idx) => selectedAnswers[idx] === q.correct).length;
  const score = Math.round((correctCount / quizzes.length) * 100);
  const isPassed = score >= 60;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">형성평가 퀴즈</h3>
          <p className="text-sm text-slate-500 mt-1">이번 차시에서 배운 핵심 개념을 확인해 보세요. (총 3문항, 60점 이상 통과)</p>
        </div>
        {submitted && (
          <div className="flex items-center space-x-3 bg-indigo-50 border border-indigo-200 px-4 py-2 rounded-2xl">
            <Award className="w-6 h-6 text-indigo-600" />
            <div>
              <div className="text-xs text-indigo-600 font-semibold">획득 점수</div>
              <div className="text-xl font-extrabold text-indigo-950">{score}점 / 100점</div>
            </div>
          </div>
        )}
      </div>

      {quizzes.map((q, qIndex) => {
        const isCorrect = submitted && selectedAnswers[qIndex] === q.correct;
        const isWrong = submitted && selectedAnswers[qIndex] !== q.correct;

        return (
          <div
            key={qIndex}
            className={`p-6 rounded-2xl border transition-all ${
              submitted
                ? isCorrect
                  ? 'bg-emerald-50/60 border-emerald-300'
                  : 'bg-rose-50/60 border-rose-300'
                : 'bg-white border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-start space-x-3">
                <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {qIndex + 1}
                </span>
                <h4 className="text-base font-bold text-slate-900 leading-snug">{q.question}</h4>
              </div>

              {submitted && (
                <div>
                  {isCorrect ? (
                    <span className="flex items-center space-x-1 text-emerald-700 font-bold text-sm bg-emerald-100 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>정답</span>
                    </span>
                  ) : (
                    <span className="flex items-center space-x-1 text-rose-700 font-bold text-sm bg-rose-100 px-3 py-1 rounded-full">
                      <XCircle className="w-4 h-4" />
                      <span>오답</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* 보기 목록 */}
            <div className="grid grid-cols-1 gap-2.5 ml-10">
              {q.options.map((option, oIndex) => {
                const isSelected = selectedAnswers[qIndex] === oIndex;
                let optionStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-indigo-50/60 hover:border-indigo-200';

                if (isSelected) {
                  optionStyle = 'bg-indigo-50 border-indigo-600 text-indigo-950 font-bold ring-2 ring-indigo-100';
                }
                if (submitted) {
                  if (oIndex === q.correct) {
                    optionStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold';
                  } else if (isSelected && isWrong) {
                    optionStyle = 'bg-rose-100 border-rose-400 text-rose-900 line-through';
                  } else {
                    optionStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={oIndex}
                    type="button"
                    onClick={() => handleSelect(qIndex, oIndex)}
                    disabled={submitted}
                    className={`w-full p-3.5 rounded-xl border text-left text-sm transition-all flex items-center justify-between ${optionStyle}`}
                  >
                    <span>{oIndex + 1}. {option}</span>
                    {isSelected && !submitted && (
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* 정답 해설 및 힌트 */}
            {submitted && (
              <div className="mt-4 pt-4 border-t border-slate-200/60 ml-10 text-xs">
                <button
                  type="button"
                  onClick={() => handleToggleHint(qIndex)}
                  className="text-indigo-600 font-bold hover:underline flex items-center space-x-1 mb-2"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>{showExplanation[qIndex] ? '해설 접기' : '정답 및 해설 보기'}</span>
                </button>
                {showExplanation[qIndex] && (
                  <div className="p-3 bg-white/80 rounded-xl border border-slate-200 text-slate-700 leading-relaxed font-medium">
                    <span className="font-bold text-indigo-600">[해설] </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* 채점 및 완료 액션 바 */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-base shadow-lg shadow-indigo-100 transition-all flex items-center justify-center space-x-2"
          >
            <span>채점하기 ({Object.keys(selectedAnswers).length}/{quizzes.length})</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRetry}
              className="w-full sm:w-auto h-13 px-5 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 flex items-center justify-center space-x-1.5 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>다시 풀기</span>
            </button>

            <div className="flex items-center space-x-2 w-full sm:w-auto flex-1 justify-end">
              <button
                type="button"
                onClick={() => onComplete(score, null)}
                className="flex-1 sm:flex-initial h-13 px-5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50 font-bold text-xs text-indigo-700 transition-all"
              >
                대시보드로 이동
              </button>

              {nextLessonId && (
                <button
                  type="button"
                  onClick={() => onComplete(score, nextLessonId)}
                  className="flex-1 sm:flex-initial h-13 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-100 flex items-center justify-center space-x-1.5 transition-all"
                >
                  <span>다음 {nextLessonId}차시 바로 시작</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
