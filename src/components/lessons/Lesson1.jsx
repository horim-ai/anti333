import React, { useState } from 'react';
import LessonContainer from './LessonContainer';
import QuizSection from './QuizSection';
import { Layers, GitMerge, ArrowRight, CheckCircle2, RotateCcw, Sparkles, HelpCircle } from 'lucide-react';

export default function Lesson1({ onBack, onSelectLesson, onCompleteLesson }) {
  const [activeTab, setActiveTab] = useState('concept');

  // 실습 1: 샌드위치 만들기 단계 정렬 상태
  const initialCards = [
    { id: 'c3', text: '3. 빵 사이에 햄과 치즈, 양상추를 올린다', order: 3 },
    { id: 'c1', text: '1. 식빵 2장을 준비하여 접시에 놓는다', order: 1 },
    { id: 'c4', text: '4. 남은 빵 한 장을 위에 덮고 반으로 썬다', order: 4 },
    { id: 'c2', text: '2. 빵 한 면에 버터나 마요네즈를 바른다', order: 2 },
  ];
  const [cards, setCards] = useState(initialCards);
  const [isSortedCorrectly, setIsSortedCorrectly] = useState(false);

  const moveCard = (fromIndex, toIndex) => {
    const updated = [...cards];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setCards(updated);
    
    // 정렬 확인
    const isCorrect = updated.every((c, i) => c.order === i + 1);
    setIsSortedCorrectly(isCorrect);
  };

  // 실습 2: 순서도 기호 매칭 상태
  const [flowchartSlots, setFlowchartSlots] = useState({
    slot1: null, // 시작/끝 (타원)
    slot2: null, // 처리 (직사각형)
    slot3: null  // 판단 (마름모)
  });
  const availableBlocks = [
    { id: 'b_rect', name: '처리 (직사각형)', desc: '값 계산이나 동작 실행', type: 'rect' },
    { id: 'b_oval', name: '시작/끝 (타원)', desc: '알고리즘의 시작과 끝', type: 'oval' },
    { id: 'b_diamond', name: '판단 (마름모)', desc: '조건을 검사하여 참/거짓 분기', type: 'diamond' }
  ];

  const handleAssignBlock = (slotKey, block) => {
    setFlowchartSlots(prev => ({
      ...prev,
      [slotKey]: block
    }));
  };

  const isFlowchartComplete = 
    flowchartSlots.slot1?.type === 'oval' &&
    flowchartSlots.slot2?.type === 'rect' &&
    flowchartSlots.slot3?.type === 'diamond';

  // 1차시 형성평가 문제 (3문항)
  const quizzes = [
    {
      question: "복잡한 문제를 해결하기 위해 작은 단위의 작업들로 나누어 생각하는 과정을 무엇이라고 할까요?",
      options: ["문제 분해", "알고리즘 최적화", "디버깅", "변수 선언"],
      correct: 0,
      explanation: "복잡한 전체 문제를 해결 가능한 작은 하위 문제들로 쪼개는 과정을 '문제 분해'라고 합니다."
    },
    {
      question: "알고리즘이 갖추어야 할 3대 조건에 해당하지 않는 것은 무엇일까요?",
      options: ["명확성 (명령이 모호하지 않고 명확해야 함)", "순서성 (수행 순서가 정확해야 함)", "영구성 (명령이 영원히 끝나지 않아야 함)", "유한성 (일정한 단계 후 반드시 종료되어야 함)"],
      correct: 2,
      explanation: "알고리즘은 무한히 반복되면 안 되며 반드시 유한한 단계 내에서 끝나야 하므로 '유한성'이 필수 조건입니다. 영구성은 조건이 아닙니다."
    },
    {
      question: "순서도(Flowchart)에서 '조건에 따라 예(Yes) 또는 아니오(No)로 길이 갈라지는 판단'을 나타내는 기호는?",
      options: ["타원", "직사각형", "마름모", "평행사변형"],
      correct: 2,
      explanation: "마름모는 '온도가 30도 이상인가?'와 같이 조건 검사를 통해 참/거짓으로 흐름을 분기하는 '판단' 기호입니다."
    }
  ];

  const essayQuestion = {
    question: "일상생활 속 하나의 문제(예: 라면 끓이기, 등교 준비 등)를 정하고, '문제 분해'를 통해 3단계 이상의 명확한 순서로 나누어 적어보세요.",
    rubric: "문제 분해, 순서, 단계, 시작, 끝, 명확성",
    hint: "예: 1단계 물 끓이기 → 2단계 면과 스프 넣기 → 3단계 4분 기다린 후 그릇에 담기",
    placeholder: "예: [등교 준비] 1. 기상 후 세수하기 2. 교복 입기 3. 책가방 챙기기 4. 현관문 나서기"
  };

  const lessonInfo = {
    title: "1차시: 문제 분해와 알고리즘",
    tag: "1차시",
    duration: "15분"
  };

  return (
    <LessonContainer
      lesson={lessonInfo}
      currentLessonId={1}
      onSelectLesson={onSelectLesson}
      onBack={onBack}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {/* 1단계: 개념 열기 */}
      {activeTab === 'concept' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-lg">
            <span className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full mb-3 inline-block">핵심 개념 요약</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">어려운 문제도 작게 나누면 쉬워집니다!</h3>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl">
              컴퓨터는 사람처럼 한 번에 '맛있는 샌드위치를 만들어줘'라는 말을 이해하지 못합니다. 
              재료 준비, 빵 놓기, 소스 바르기 등 순서대로 명확하게 명령을 주어야 하는데, 이 과정을 <strong>문제 분해</strong>와 <strong>알고리즘</strong>이라고 합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-4">1</div>
                <h4 className="text-lg font-bold text-slate-800 mb-2">문제 분해</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  하나의 커다란 문제를 해결하기 위해 해결하기 쉬운 작은 조각 단위로 쪼개는 생각 기술입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 font-medium">
                💡 예: 방 청소하기 → 책상 정리, 바닥 쓸기, 쓰레기통 비우기
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-4">2</div>
                <h4 className="text-lg font-bold text-slate-800 mb-2">알고리즘의 조건</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  어떤 문제를 해결하기 위한 구체적인 절차나 방법으로, 반드시 3가지 조건을 갖추어야 합니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1 font-medium">
                <div>• <strong>명확성</strong>: 모호하지 않은 명령</div>
                <div>• <strong>순서성</strong>: 앞뒤 순서의 정확성</div>
                <div>• <strong>유한성</strong>: 정해진 시간 내 종료</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-4">3</div>
                <h4 className="text-lg font-bold text-slate-800 mb-2">순서도 기호</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  알고리즘의 흐름을 약속된 기호와 화살표로 한눈에 알아보기 쉽게 그린 그림입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 space-y-1 font-medium">
                <div>• <strong>타원</strong>: 시작과 끝</div>
                <div>• <strong>직사각형</strong>: 처리 및 계산</div>
                <div>• <strong>마름모</strong>: 조건 판단(예/아니오)</div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-100 flex items-center space-x-2 transition-all"
            >
              <span>2단계 인터랙티브 실습 하러가기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 2단계: 인터랙티브 실습 */}
      {activeTab === 'practice' && (
        <div className="space-y-8">
          {/* 실습 1: 샌드위치 순서 정렬 */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">미션 1</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">샌드위치 만들기 단계 순서 맞추기</h3>
                <p className="text-xs text-slate-500 mt-1">위아래 화살표 버튼을 눌러 올바른 순서대로 카드를 재배열해 보세요.</p>
              </div>
              {isSortedCorrectly ? (
                <span className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>완벽한 알고리즘 순서!</span>
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-xl">
                  순서를 맞춰보세요
                </span>
              )}
            </div>

            <div className="space-y-3 mt-6">
              {cards.map((card, index) => (
                <div
                  key={card.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between transition-all"
                >
                  <span className="text-sm font-bold text-slate-800">{card.text}</span>
                  <div className="flex items-center space-x-1.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveCard(index, index - 1)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-indigo-50"
                    >
                      ▲ 위로
                    </button>
                    <button
                      type="button"
                      disabled={index === cards.length - 1}
                      onClick={() => moveCard(index, index + 1)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-600 disabled:opacity-30 hover:bg-indigo-50"
                    >
                      ▼ 아래로
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 실습 2: 순서도 기호 매칭 */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">미션 2</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">순서도 빈칸에 알맞은 기호 배치하기</h3>
                <p className="text-xs text-slate-500 mt-1">하단의 블록 카드를 클릭하여 순서도의 빈칸(1, 2, 3)에 알맞게 넣어보세요.</p>
              </div>
              {isFlowchartComplete ? (
                <span className="flex items-center space-x-1 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl text-xs font-bold border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>모든 기호 일치 성공!</span>
                </span>
              ) : (
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-3 py-1 rounded-xl">
                  빈칸 채우기
                </span>
              )}
            </div>

            {/* 순서도 구조 시각화 */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center space-y-4 my-6">
              {/* Slot 1: 시작 */}
              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-400 mb-1 font-semibold">단계 1: 프로그램의 시작</div>
                <div className="w-56 h-14 rounded-full border-2 border-dashed border-indigo-400 bg-white flex items-center justify-center font-bold text-sm text-indigo-900 shadow-sm">
                  {flowchartSlots.slot1 ? flowchartSlots.slot1.name : '[ 빈칸 1: 알맞은 블록을 클릭 ]'}
                </div>
              </div>
              <div className="text-slate-400 font-bold">↓</div>

              {/* Slot 2: 처리 */}
              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-400 mb-1 font-semibold">단계 2: 온도 측정 및 계산</div>
                <div className="w-56 h-14 rounded-xl border-2 border-dashed border-indigo-400 bg-white flex items-center justify-center font-bold text-sm text-indigo-900 shadow-sm">
                  {flowchartSlots.slot2 ? flowchartSlots.slot2.name : '[ 빈칸 2: 알맞은 블록을 클릭 ]'}
                </div>
              </div>
              <div className="text-slate-400 font-bold">↓</div>

              {/* Slot 3: 판단 */}
              <div className="flex flex-col items-center">
                <div className="text-xs text-slate-400 mb-1 font-semibold">단계 3: 온도가 28도 이상인가?</div>
                <div className="w-56 h-14 rounded-2xl rotate-45 border-2 border-dashed border-indigo-400 bg-white flex items-center justify-center font-bold text-sm text-indigo-900 shadow-sm">
                  <span className="-rotate-45 text-center text-xs px-2">
                    {flowchartSlots.slot3 ? flowchartSlots.slot3.name : '[ 빈칸 3 ]'}
                  </span>
                </div>
              </div>
            </div>

            {/* 선택 가능한 블록들 */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {availableBlocks.map((b) => (
                <div key={b.id} className="p-3 bg-indigo-50/50 rounded-2xl border border-indigo-200/80">
                  <div className="font-bold text-sm text-indigo-950 mb-1">{b.name}</div>
                  <div className="text-[11px] text-slate-500 mb-2">{b.desc}</div>
                  <div className="grid grid-cols-3 gap-1">
                    <button
                      type="button"
                      onClick={() => handleAssignBlock('slot1', b)}
                      className="py-1 rounded bg-white hover:bg-indigo-600 hover:text-white text-[11px] font-bold border border-indigo-200"
                    >
                      빈칸 1
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAssignBlock('slot2', b)}
                      className="py-1 rounded bg-white hover:bg-indigo-600 hover:text-white text-[11px] font-bold border border-indigo-200"
                    >
                      빈칸 2
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAssignBlock('slot3', b)}
                      className="py-1 rounded bg-white hover:bg-indigo-600 hover:text-white text-[11px] font-bold border border-indigo-200"
                    >
                      빈칸 3
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-100 flex items-center space-x-2 transition-all"
            >
              <span>3단계 형성평가 퀴즈 풀기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 3단계: 형성평가 퀴즈 */}
      {activeTab === 'quiz' && (
        <QuizSection
          quizzes={quizzes}
          essayQuestion={essayQuestion}
          nextLessonId={2}
          onComplete={(score, nextId, essay) => onCompleteLesson(1, score, nextId, essay)}
        />
      )}
    </LessonContainer>
  );
}
