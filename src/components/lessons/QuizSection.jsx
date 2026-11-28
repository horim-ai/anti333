import React, { useState } from 'react';
import {
  CheckCircle2, XCircle, HelpCircle, ArrowRight, RotateCcw,
  Award, Sparkles, MessageSquare, Loader2
} from 'lucide-react';
import { getGeminiEssayFeedback } from '../../utils/geminiApi';

export default function QuizSection({ quizzes, essayQuestion, nextLessonId, onComplete }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState({});

  // 서답형 문항 상태
  const [essayAnswer, setEssayAnswer] = useState('');
  const [essayChecked, setEssayChecked] = useState(false);
  const [aiFeedback, setAiFeedback] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);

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

  const handleRequestAiFeedback = async () => {
    if (!essayQuestion) return;
    setLoadingAi(true);
    const res = await getGeminiEssayFeedback({
      question: essayQuestion.question,
      rubric: essayQuestion.rubric,
      studentAnswer: essayAnswer
    });
    setLoadingAi(false);

    if (!res.success) {
      alert(res.message);
      return;
    }
    setAiFeedback(res);
    setEssayChecked(true);
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length < quizzes.length) {
      alert('객관식 문항을 모두 선택해 주세요!');
      return;
    }
    if (essayQuestion && !essayAnswer.trim()) {
      alert('하단의 서답형 문항도 작성해 주세요!');
      return;
    }
    setSubmitted(true);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setShowExplanation({});
    setEssayAnswer('');
    setEssayChecked(false);
    setAiFeedback(null);
  };

  // 점수 계산 (객관식 3문항 75점 + 서답형 작성 체크 25점 = 100점)
  const correctCount = quizzes.filter((q, idx) => selectedAnswers[idx] === q.correct).length;
  const mcScore = Math.round((correctCount / quizzes.length) * (essayQuestion ? 75 : 100));
  const essayScore = essayQuestion && essayAnswer.trim().length >= 5 ? 25 : 0;
  const score = Math.min(100, mcScore + essayScore);

  const essayPayload = essayQuestion ? {
    question: essayQuestion.question,
    answer: essayAnswer.trim(),
    checked: essayChecked,
    feedback: aiFeedback ? `[${aiFeedback.level}] ${aiFeedback.praise} / ${aiFeedback.advice}` : '작성 완료'
  } : null;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">형성평가 퀴즈 (객관식 + 서답형)</h3>
          <p className="text-sm text-slate-500 mt-1">
            객관식 {quizzes.length}문항과 서답형 1문항을 풀고 제미나이 AI 피드백을 받아보세요. (60점 이상 통과)
          </p>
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

      {/* 객관식 문항들 */}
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

      {/* 서답형 문항 + 제미나이 AI 피드백 카드 */}
      {essayQuestion && (
        <div className="p-6 rounded-3xl border-2 border-violet-200 bg-gradient-to-br from-white to-violet-50/40 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-lg bg-violet-600 text-white font-bold text-xs flex items-center space-x-1">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>서답형 문항 (25점)</span>
              </span>
              <span className="text-xs font-bold text-violet-700 bg-violet-100 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Gemini AI 피드백</span>
              </span>
            </div>

            {/* 서답형 체크박스 */}
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-700 cursor-pointer bg-white px-3 py-1.5 rounded-xl border border-slate-200">
              <input
                type="checkbox"
                checked={essayChecked}
                onChange={(e) => setEssayChecked(e.target.checked)}
                className="w-4 h-4 rounded text-violet-600 focus:ring-violet-500"
              />
              <span>서답형 답안 확인 체크</span>
            </label>
          </div>

          <h4 className="text-base font-bold text-slate-900 mb-3 leading-snug">
            {quizzes.length + 1}. {essayQuestion.question}
          </h4>

          <textarea
            value={essayAnswer}
            onChange={(e) => setEssayAnswer(e.target.value)}
            disabled={submitted}
            rows={3}
            placeholder={essayQuestion.placeholder || '여기에 자신의 생각을 5글자 이상 구체적으로 작성해 보세요...'}
            className="w-full p-4 rounded-2xl border border-slate-300 bg-white text-sm text-slate-800 outline-none focus:border-violet-600 focus:ring-4 focus:ring-violet-100 transition-all resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
            <span className="text-[11px] text-slate-500">
              💡 힌트: {essayQuestion.hint}
            </span>
            <button
              type="button"
              onClick={handleRequestAiFeedback}
              disabled={loadingAi}
              className="h-11 px-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-violet-100 transition-all active:scale-95 disabled:opacity-60"
            >
              {loadingAi ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>제미나이가 분석 중...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>제미나이 AI 피드백 받기</span>
                </>
              )}
            </button>
          </div>

          {/* 제미나이 AI 피드백 결과 박스 */}
          {aiFeedback && (
            <div className="mt-4 p-4 rounded-2xl bg-white border border-violet-200 shadow-sm space-y-2 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-violet-800 flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-violet-600" />
                  <span>{aiFeedback.isGemini ? 'Gemini AI 맞춤 피드백' : '호림T 스마트 분석 피드백'}</span>
                </span>
                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                  aiFeedback.level === '우수'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  성취 수준: {aiFeedback.level}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-emerald-700">👍 잘한 점: </strong>
                {aiFeedback.praise}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                <strong className="text-indigo-700">💡 보완 팁: </strong>
                {aiFeedback.advice}
              </p>
              {aiFeedback.warning && (
                <p className="text-[11px] text-amber-700 bg-amber-50 p-2 rounded-lg">
                  {aiFeedback.warning}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* 채점 및 완료 액션 바 */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-base shadow-lg shadow-indigo-100 transition-all flex items-center justify-center space-x-2"
          >
            <span>채점하기 (객관식 {Object.keys(selectedAnswers).length}/{quizzes.length} + 서답형)</span>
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
                onClick={() => onComplete(score, null, essayPayload)}
                className="flex-1 sm:flex-initial h-13 px-5 rounded-xl border border-indigo-200 bg-white hover:bg-indigo-50 font-bold text-xs text-indigo-700 transition-all"
              >
                대시보드로 이동
              </button>

              {nextLessonId && (
                <button
                  type="button"
                  onClick={() => onComplete(score, nextLessonId, essayPayload)}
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
