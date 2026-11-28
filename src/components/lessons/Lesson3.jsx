import React, { useState } from 'react';
import LessonContainer from './LessonContainer';
import QuizSection from './QuizSection';
import { Plus, Minus, X, ArrowRight, CheckCircle2, Box, ShoppingCart, Trash2 } from 'lucide-react';

export default function Lesson3({ onBack, onSelectLesson, onCompleteLesson }) {
  const [activeTab, setActiveTab] = useState('concept');

  // 실습 1: 변수 상자 인터랙션
  const [score, setScore] = useState(10);
  const [coin, setCoin] = useState(0);

  // 실습 2: 동적 리스트(장바구니) 인터랙션
  const [items, setItems] = useState(['사과', '연필', '노트']);
  const [newItemInput, setNewItemInput] = useState('');

  const handleAddItem = () => {
    if (newItemInput.trim() && items.length < 5) {
      setItems([...items, newItemInput.trim()]);
      setNewItemInput('');
    }
  };

  const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // 3차시 형성평가 퀴즈
  const quizzes = [
    {
      question: "프로그램에서 데이터를 저장하기 위해 이름을 붙여둔 '기억 공간(상자)'을 무엇이라고 부를까요?",
      options: ["변수 (Variable)", "상수 (Constant)", "인덱스 (Index)", "알고리즘 (Algorithm)"],
      correct: 0,
      explanation: "변수는 하나의 값을 저장할 수 있는 메모리 공간으로, 프로그램 실행 도중 언제든 값이 바뀔 수 있습니다."
    },
    {
      question: "파이썬이나 자바스크립트 등 대부분의 프로그래밍 언어에서 리스트(배열)의 첫 번째 요소의 인덱스 번호는 몇 번일까요?",
      options: ["1번", "0번", "-1번", "100번"],
      correct: 1,
      explanation: "컴퓨터 과학의 대다수 언어에서 리스트의 첫 번째 항목 번호는 0(Zero-based Index)부터 시작합니다."
    },
    {
      question: "초기 변수 score가 50일 때, 'score = score + 20' 명령을 실행한 후 score에 저장된 최종 값은?",
      options: ["50", "20", "70", "5020"],
      correct: 2,
      explanation: "기존 50에 20을 더한 결과인 70이 변수 score에 다시 대입(할당)됩니다."
    }
  ];

  const essayQuestion = {
    question: "게임에서 플레이어가 보석을 먹을 때마다 점수가 10점씩 올라가게 하려면, 어떤 이름의 '변수'를 만들고 값을 어떻게 바꾸어야 할지 설명해 보세요.",
    rubric: "변수, score, 점수, 대입, 저장, +10, 증가",
    hint: "score라는 변수 상자를 만들고, 기존 값에 10을 더해 다시 저장하는 식을 떠올려 보세요.",
    placeholder: "예: score라는 변수를 만들고 처음에 0을 넣은 뒤, 보석을 먹을 때마다 score = score + 10 으로 바꿉니다."
  };

  const lessonInfo = {
    title: "3차시: 변수와 리스트",
    tag: "3차시",
    duration: "15분"
  };

  return (
    <LessonContainer
      lesson={lessonInfo}
      currentLessonId={3}
      onSelectLesson={onSelectLesson}
      onBack={onBack}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {/* 1단계: 개념 열기 */}
      {activeTab === 'concept' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-800 rounded-3xl p-8 text-white shadow-lg">
            <span className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full mb-3 inline-block">데이터 저장과 관리</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">데이터에 이름표를 붙이고 모아서 관리하세요!</h3>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed max-w-2xl">
              게임 점수, 남은 시간, 캐릭터 체력 등 시시각각 변하는 값은 <strong>변수</strong>라는 이름표 상자에 담고, 
              학생 명단이나 장바구니 목록처럼 여러 데이터를 묶을 때는 <strong>리스트</strong>라는 사물함에 담습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-indigo-600 font-bold mb-3">
                  <Box className="w-5 h-5" />
                  <span>변수 (Variable)</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">이름표가 달린 하나의 값 상자</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                  하나의 상자에는 한 번에 <strong>단 하나의 값</strong>만 들어갈 수 있습니다. 새로운 값을 넣으면 이전 값은 덮어씌워져 사라집니다.
                </p>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1 font-mono">
                  <div>score = 100 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;// score 상자에 100 저장</div>
                  <div>score = score + 10 // 100 + 10 = 110으로 변경!</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-emerald-600 font-bold mb-3">
                  <ShoppingCart className="w-5 h-5" />
                  <span>리스트 (List)</span>
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">순서가 있는 데이터 사물함</h4>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                  여러 개의 데이터를 칸칸이 모아서 관리합니다. 각 칸에는 <strong>0번부터 시작하는 번호표(인덱스)</strong>가 붙어 있습니다.
                </p>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1 font-mono">
                  <div>cart = ['사과', '바나나', '포도']</div>
                  <div>cart[0] → '사과' (첫 번째 칸!)</div>
                  <div>cart[1] → '바나나' (두 번째 칸!)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-100 flex items-center space-x-2 transition-all"
            >
              <span>2단계 인터랙티브 변수·리스트 실습</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 2단계: 인터랙티브 실습 */}
      {activeTab === 'practice' && (
        <div className="space-y-8">
          
          {/* 미션 1: 변수 상자 연산 시뮬레이션 */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">미션 1</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">변수 상자에 값 대입 및 연산해보기</h3>
            <p className="text-xs text-slate-500 mt-1">버튼을 클릭하면 변수 상자 내부의 숫자가 실시간으로 어떻게 변하는지 확인해 보세요.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              {/* score 변수 상자 */}
              <div className="p-6 rounded-2xl bg-indigo-50/60 border-2 border-indigo-200 flex flex-col items-center">
                <span className="text-xs font-bold text-indigo-600 mb-2">변수 이름: score</span>
                <div className="w-28 h-28 rounded-2xl bg-white border-2 border-indigo-600 shadow-md flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-indigo-900">{score}</span>
                  <span className="text-[10px] text-slate-400 mt-1">저장된 값</span>
                </div>
                <div className="flex items-center space-x-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setScore(s => s + 10)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
                  >
                    +10 점 증가
                  </button>
                  <button
                    type="button"
                    onClick={() => setScore(s => Math.max(0, s - 5))}
                    className="px-3 py-1.5 rounded-xl bg-white border border-indigo-300 text-indigo-800 text-xs font-bold hover:bg-indigo-50 transition-colors"
                  >
                    -5 점 감소
                  </button>
                  <button
                    type="button"
                    onClick={() => setScore(10)}
                    className="px-2 py-1.5 rounded-xl bg-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-300"
                  >
                    초기화
                  </button>
                </div>
              </div>

              {/* coin 변수 상자 */}
              <div className="p-6 rounded-2xl bg-amber-50/60 border-2 border-amber-200 flex flex-col items-center">
                <span className="text-xs font-bold text-amber-700 mb-2">변수 이름: coin</span>
                <div className="w-28 h-28 rounded-2xl bg-white border-2 border-amber-500 shadow-md flex flex-col items-center justify-center">
                  <span className="text-3xl font-extrabold text-amber-900">{coin}</span>
                  <span className="text-[10px] text-slate-400 mt-1">저장된 코인</span>
                </div>
                <div className="flex items-center space-x-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setCoin(c => c + 1)}
                    className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
                  >
                    🪙 코인 +1 획득
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoin(c => c * 2 || 2)}
                    className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-50 transition-colors"
                  >
                    ✨ 2배 보너스(×2)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoin(0)}
                    className="px-2 py-1.5 rounded-xl bg-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-300"
                  >
                    초기화
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 미션 2: 동적 리스트(인덱스 사물함) 시뮬레이션 */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">미션 2</span>
            <h3 className="text-xl font-bold text-slate-900 mt-1">리스트 사물함과 인덱스 번호표 체험하기</h3>
            <p className="text-xs text-slate-500 mt-1">
              리스트에 새 아이템을 추가하거나 삭제하면서 각 칸의 <strong>인덱스(0부터 시작)</strong>가 어떻게 변하는지 확인해 보세요.
            </p>

            {/* 리스트 사물함 시각화 */}
            <div className="flex flex-wrap gap-4 my-6 items-center">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="w-32 h-36 rounded-2xl border-2 border-emerald-400 bg-emerald-50/50 p-3 flex flex-col justify-between shadow-sm relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-emerald-600 text-white font-mono">
                      [{index}]번 칸
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(index)}
                      className="text-rose-500 hover:text-rose-700"
                      title="삭제 (pop)"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-center font-bold text-slate-800 text-base">{item}</div>
                  <div className="text-[10px] text-slate-400 text-center font-mono">items[{index}]</div>
                </div>
              ))}

              {items.length === 0 && (
                <div className="w-full py-8 text-center text-slate-400 text-xs">
                  리스트가 비어 있습니다. 아이템을 추가해 보세요!
                </div>
              )}
            </div>

            {/* 아이템 추가 컨트롤 */}
            <div className="flex items-center space-x-2 max-w-md">
              <input
                type="text"
                value={newItemInput}
                onChange={(e) => setNewItemInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddItem()}
                placeholder="추가할 아이템 이름 (예: 필통)"
                className="flex-1 h-12 px-4 rounded-xl border border-slate-200 text-sm font-semibold outline-none focus:border-emerald-600"
              />
              <button
                type="button"
                onClick={handleAddItem}
                disabled={!newItemInput.trim() || items.length >= 5}
                className="h-12 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white text-xs font-bold transition-colors"
              >
                + 리스트에 추가 (append)
              </button>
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
          nextLessonId={4}
          onComplete={(score, nextId, essay) => onCompleteLesson(3, score, nextId, essay)}
        />
      )}
    </LessonContainer>
  );
}
