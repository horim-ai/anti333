import React, { useState } from 'react';
import LessonContainer from './LessonContainer';
import QuizSection from './QuizSection';
import { Bug, CheckCircle2, RotateCcw, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function Lesson4({ onBack, onSelectLesson, onCompleteLesson }) {
  const [activeTab, setActiveTab] = useState('concept');

  // 디버깅 실습 3개 미션 상태
  const [missions, setMissions] = useState([
    {
      id: 1,
      title: "미션 1: 무한 반복 버그 고치기",
      scenario: "count가 1부터 5까지 출력되어야 하는데, 멈추지 않고 영원히 출력되고 있습니다!",
      buggyCode: "while (count <= 5) {\n    print(count);\n    // [버그] 증가 코드가 빠져있음!\n}",
      options: [
        { text: "count = count + 1; 추가하기", isFix: true },
        { text: "count = 0; 으로 변경하기", isFix: false },
        { text: "print('종료'); 추가하기", isFix: false }
      ],
      solved: false
    },
    {
      id: 2,
      title: "미션 2: 잘못된 점수 합격 판정 고치기",
      scenario: "80점 이상이면 '합격'이어야 하는데, 90점을 맞아도 '불합격'이 나옵니다!",
      buggyCode: "if (score < 80) {\n    print('합격');\n} else {\n    print('불합격');\n}",
      options: [
        { text: "조건문을 score >= 80 으로 부등호 고치기", isFix: true },
        { text: "score = 100 으로 고정하기", isFix: false },
        { text: "if문을 삭제하기", isFix: false }
      ],
      solved: false
    },
    {
      id: 3,
      title: "미션 3: 리스트 인덱스 범위 초과(IndexError) 고치기",
      scenario: "3개의 과일이 들어있는 리스트인데 4번째를 찾으려다 프로그램이 멈췄습니다!",
      buggyCode: "fruits = ['사과', '배', '포도'];\nprint(fruits[3]); // [에러] 범위를 벗어남!",
      options: [
        { text: "fruits[2] 로 마지막 요소 인덱스 수정하기", isFix: true },
        { text: "fruits[4] 로 더 큰 번호 넣기", isFix: false },
        { text: "리스트 이름 바꾸기", isFix: false }
      ],
      solved: false
    }
  ]);

  const handleFixMission = (missionId, isFix) => {
    if (isFix) {
      setMissions(prev =>
        prev.map(m => m.id === missionId ? { ...m, solved: true } : m)
      );
    } else {
      alert('올바른 수정 방법이 아닙니다. 다시 시도해 보세요!');
    }
  };

  const allMissionsSolved = missions.every(m => m.solved);

  // 4차시 형성평가 퀴즈
  const quizzes = [
    {
      question: "프로그램에 존재하는 오류나 잘못을 '버그(Bug)'라고 하며, 이 버그를 찾아 바로잡는 과정을 무엇이라 할까요?",
      options: ["컴파일 (Compile)", "디버깅 (Debugging)", "패키징 (Packaging)", "인덱싱 (Indexing)"],
      correct: 1,
      explanation: "프로그램의 오류(버그)를 찾아 원인을 분석하고 올바르게 고치는 모든 과정을 '디버깅(Debugging)'이라고 합니다."
    },
    {
      question: "문법 규칙(예: 따옴표 누락, 철자 오류)을 지키지 않아 실행조차 되지 않고 발생하는 오류의 종류는?",
      options: ["구문 오류 (Syntax Error)", "논리 오류 (Logic Error)", "실행 오류 (Runtime Error)", "네트워크 오류"],
      correct: 0,
      explanation: "프로그래밍 언어의 문법 규칙을 어겨 번역(컴파일/인터프리트) 단계에서 걸러지는 에러를 '구문 오류'라고 합니다."
    },
    {
      question: "문법적으로는 틀린 곳이 없어서 프로그램이 정상 실행되지만, 개발자의 계산 착오나 의도와 다른 엉뚱한 결과가 나오는 오류는?",
      options: ["구문 오류", "논리 오류 (Logic Error)", "기계 오류", "입력 오류"],
      correct: 1,
      explanation: "부등호를 반대로 쓰거나 덧셈 대신 뺄셈을 하는 등 논리적 생각의 잘못으로 엉뚱한 결과가 나오는 것을 '논리 오류'라고 합니다."
    }
  ];

  const essayQuestion = {
    question: "프로그램을 실행했을 때 문법 오류는 없지만 내가 원하던 계산 결과와 다르게 나올 때, 이 오류를 무엇이라 부르며 어떻게 고칠 수 있을지 서술해 보세요.",
    rubric: "논리 오류, 디버깅, 원인, 추적, 조건, 수정",
    hint: "'논리 오류'와 오류를 찾아 수정하는 '디버깅' 과정을 연결하여 설명해 보세요.",
    placeholder: "예: 논리 오류라고 부르며, 코드의 계산식이나 조건문을 한 줄씩 확인해 원인을 찾고 수정하는 디버깅으로 고칠 수 있습니다."
  };

  const lessonInfo = {
    title: "4차시: 프로그램 설계와 디버깅",
    tag: "4차시",
    duration: "15분"
  };

  return (
    <LessonContainer
      lesson={lessonInfo}
      currentLessonId={4}
      onSelectLesson={onSelectLesson}
      onBack={onBack}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {/* 1단계: 개념 열기 */}
      {activeTab === 'concept' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-rose-600 to-amber-700 rounded-3xl p-8 text-white shadow-lg">
            <span className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full mb-3 inline-block">오류를 찾는 프로그래머의 자세</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">오류(버그)는 실패가 아닌 성장의 기회입니다!</h3>
            <p className="text-rose-100 text-sm sm:text-base leading-relaxed max-w-2xl">
              아무리 뛰어난 소프트웨어 엔지니어도 처음부터 완벽한 코드를 작성할 수는 없습니다. 
              오류의 원인을 단계적으로 추적하고 수정하는 <strong>디버깅(Debugging)</strong> 능력이 곧 최고의 프로그래밍 실력입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2 py-0.5 bg-rose-100 text-rose-700 rounded">1. 문법 에러</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">구문 오류 (Syntax)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  철자가 틀리거나 괄호, 콜론(:), 따옴표를 닫지 않아 문법 검사기에서 바로 잡히는 오류입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                print("안녕) // 따옴표 누락!
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-700 rounded">2. 생각 에러</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">논리 오류 (Logic)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  프로그램은 잘 돌지만 결과값이 엉뚱하게 나오는 오류로, 개발자가 알고리즘 설계를 잘못한 경우입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                평균 = (국어 + 영어) // 2로 안 나눔!
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2 py-0.5 bg-purple-100 text-purple-700 rounded">3. 동작 중단 에러</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">실행 오류 (Runtime)</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  실행 도중 0으로 나누려 하거나 없는 리스트 인덱스에 접근하여 갑자기 멈추는 에러입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                100 / 0 // 0 나누기 불가능!
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-100 flex items-center space-x-2 transition-all"
            >
              <span>2단계 스팟 더 버그(Spot the Bug) 실습</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 2단계: 인터랙티브 실습 (스팟 더 버그) */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider">미션 실습</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">스팟 더 버그! 잘못된 코드를 찾아 디버깅하기</h3>
                <p className="text-xs text-slate-500 mt-1">
                  아래 3가지 상황에서 발생하는 버그를 확인하고, 올바른 해결책 버튼을 클릭하여 버그를 모두 잡으세요.
                </p>
              </div>
              {allMissionsSolved && (
                <span className="flex items-center space-x-1.5 text-emerald-700 bg-emerald-100 px-3.5 py-2 rounded-2xl font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>모든 버그 해결 완료!</span>
                </span>
              )}
            </div>

            <div className="space-y-6 mt-6">
              {missions.map((m) => (
                <div
                  key={m.id}
                  className={`p-6 rounded-2xl border transition-all ${
                    m.solved ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-extrabold text-slate-800">{m.title}</span>
                    {m.solved ? (
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>수정 완료</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-rose-600 bg-rose-100 px-2.5 py-1 rounded-lg flex items-center space-x-1">
                        <Bug className="w-3.5 h-3.5" />
                        <span>버그 발견</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 mb-3">{m.scenario}</p>

                  <div className="p-3 bg-slate-900 text-slate-200 rounded-xl font-mono text-xs mb-4 whitespace-pre">
                    {m.buggyCode}
                  </div>

                  {!m.solved ? (
                    <div>
                      <span className="text-xs font-bold text-slate-700 mb-2 block">올바른 디버깅 방법을 선택하세요:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {m.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleFixMission(m.id, opt.isFix)}
                            className="p-3 rounded-xl bg-white border border-slate-300 hover:border-indigo-600 hover:bg-indigo-50 text-slate-800 text-xs font-bold text-left transition-all"
                          >
                            🛠️ {opt.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs font-bold text-emerald-700">
                      🎉 성공적으로 코드가 수정되어 정상 동작합니다!
                    </div>
                  )}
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
              <span>3단계 최종 형성평가 퀴즈 풀기</span>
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
          nextLessonId={null}
          onComplete={(score, nextId, essay) => onCompleteLesson(4, score, nextId, essay)}
        />
      )}
    </LessonContainer>
  );
}
