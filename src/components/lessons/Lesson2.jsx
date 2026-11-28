import React, { useState } from 'react';
import LessonContainer from './LessonContainer';
import QuizSection from './QuizSection';
import { Play, RotateCcw, ArrowRight, CheckCircle2, Bot, Flag, ShieldAlert } from 'lucide-react';

export default function Lesson2({ onBack, onSelectLesson, onCompleteLesson }) {
  const [activeTab, setActiveTab] = useState('concept');

  // 5x5 그리드 로봇 시뮬레이터 상태
  // 0: 빈칸, 1: 벽(장애물), 2: 도착깃발(목적지)
  const initialGrid = [
    [0, 0, 0, 0, 0],
    [0, 1, 1, 0, 0],
    [0, 0, 1, 0, 0],
    [1, 0, 0, 0, 2],
    [0, 0, 1, 0, 0]
  ];

  const [robotPos, setRobotPos] = useState({ x: 0, y: 0, dir: 'E' }); // dir: 'N','E','S','W'
  const [commandQueue, setCommandQueue] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [missionSuccess, setMissionSuccess] = useState(false);
  const [simulationLog, setSimulationLog] = useState('명령 블록을 추가하고 실행 버튼을 눌러보세요.');

  const addCommand = (cmd) => {
    if (commandQueue.length < 8 && !isRunning) {
      setCommandQueue(prev => [...prev, cmd]);
    }
  };

  const clearCommands = () => {
    if (!isRunning) {
      setCommandQueue([]);
      resetRobot();
    }
  };

  const resetRobot = () => {
    setRobotPos({ x: 0, y: 0, dir: 'E' });
    setMissionSuccess(false);
    setSimulationLog('초기 위치로 되돌렸습니다.');
  };

  const runSimulation = async () => {
    if (commandQueue.length === 0 || isRunning) return;
    setIsRunning(true);
    resetRobot();

    let cur = { x: 0, y: 0, dir: 'E' };
    const dirs = ['N', 'E', 'S', 'W'];

    for (let i = 0; i < commandQueue.length; i++) {
      const cmd = commandQueue[i];
      await new Promise(r => setTimeout(r, 600));

      if (cmd === 'FORWARD') {
        let nx = cur.x;
        let ny = cur.y;
        if (cur.dir === 'E') nx += 1;
        else if (cur.dir === 'W') nx -= 1;
        else if (cur.dir === 'S') ny += 1;
        else if (cur.dir === 'N') ny -= 1;

        if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5 && initialGrid[ny][nx] !== 1) {
          cur.x = nx;
          cur.y = ny;
          setSimulationLog(`[순차 실행] (${nx}, ${ny}) 위치로 1칸 이동`);
        } else {
          setSimulationLog(`[벽 충돌 경고] 앞에 장애물이 있어 이동 불가!`);
        }
      } else if (cmd === 'TURN_RIGHT') {
        const idx = dirs.indexOf(cur.dir);
        cur.dir = dirs[(idx + 1) % 4];
        setSimulationLog(`[회전] 우측으로 회전 (방향: ${cur.dir})`);
      } else if (cmd === 'TURN_LEFT') {
        const idx = dirs.indexOf(cur.dir);
        cur.dir = dirs[(idx + 3) % 4];
        setSimulationLog(`[회전] 좌측으로 회전 (방향: ${cur.dir})`);
      } else if (cmd === 'REPEAT_3_FORWARD') {
        // 반복 구조: 3번 전진
        for (let rep = 1; rep <= 3; rep++) {
          let nx = cur.x;
          let ny = cur.y;
          if (cur.dir === 'E') nx += 1;
          else if (cur.dir === 'W') nx -= 1;
          else if (cur.dir === 'S') ny += 1;
          else if (cur.dir === 'N') ny -= 1;

          if (nx >= 0 && nx < 5 && ny >= 0 && ny < 5 && initialGrid[ny][nx] !== 1) {
            cur.x = nx;
            cur.y = ny;
          }
        }
        setSimulationLog(`[반복 구조] 앞으로 3칸 연속 이동 실행 완료`);
      }

      setRobotPos({ ...cur });

      // 목적지 도착 체크 (x:4, y:3)
      if (cur.x === 4 && cur.y === 3) {
        setMissionSuccess(true);
        setSimulationLog('축하합니다! 목적지 깃발에 무사히 도달했습니다!');
        break;
      }
    }

    setIsRunning(false);
  };

  // 2차시 퀴즈
  const quizzes = [
    {
      question: "위에서 아래로 작성된 명령을 순서대로 하나씩 차례로 실행하는 제어 구조는 무엇일까요?",
      options: ["선택 구조", "반복 구조", "순차 구조", "분기 구조"],
      correct: 2,
      explanation: "프로그램의 가장 기본이 되는 구조로, 명령어가 나열된 순서대로 차례대로 실행되는 것을 '순차 구조'라고 합니다."
    },
    {
      question: "'만약 신호등이 초록불이면 건너고, 그렇지 않으면 기다린다'와 같이 조건에 따라 실행할 명령을 결정하는 구조는?",
      options: ["선택 구조", "반복 구조", "순차 구조", "모듈 구조"],
      correct: 0,
      explanation: "조건의 참/거짓 여부에 따라 서로 다른 명령을 선택하여 실행하는 구조를 '선택(선택문/조건문) 구조'라고 합니다."
    },
    {
      question: "동일하거나 유사한 명령을 여러 번 되풀이하여 실행하고자 할 때 효율적으로 코드 길이를 줄여주는 구조는?",
      options: ["단순 나열 구조", "반복 구조", "함수 호출 구조", "선택 구조"],
      correct: 1,
      explanation: "반복 구조(for, while 등)는 특정 조건이나 횟수만큼 명령을 되풀이하여 알고리즘을 간결하고 효율적으로 만듭니다."
    }
  ];

  const essayQuestion = {
    question: "비가 오는 날 학교에 갈 때를 가정하여, '만약 ~라면(선택 구조)'을 사용한 짧은 알고리즘 문장을 작성해 보세요.",
    rubric: "만약, 비, 조건, 선택 구조, 우산, 아니면",
    hint: "'만약 비가 온다면 ~하고, 그렇지 않으면 ~한다' 형식으로 조건과 결과를 나누어 적어보세요.",
    placeholder: "예: 만약 비가 온다면 우산을 챙기고, 그렇지 않으면 그냥 걸어간다."
  };

  const lessonInfo = {
    title: "2차시: 순차·선택·반복 구조",
    tag: "2차시",
    duration: "15분"
  };

  return (
    <LessonContainer
      lesson={lessonInfo}
      currentLessonId={2}
      onSelectLesson={onSelectLesson}
      onBack={onBack}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
    >
      {/* 1단계: 개념 열기 */}
      {activeTab === 'concept' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-violet-600 to-purple-800 rounded-3xl p-8 text-white shadow-lg">
            <span className="text-xs font-bold px-3 py-1 bg-white/20 rounded-full mb-3 inline-block">프로그래밍 3대 기둥</span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">모든 복잡한 프로그램은 이 3가지로 이루어져 있습니다!</h3>
            <p className="text-violet-100 text-sm sm:text-base leading-relaxed max-w-2xl">
              아무리 거대한 인공지능이나 게임도 쪼개어 보면 <strong>순서대로 실행하고(순차)</strong>, 
              <strong>조건에 따라 나누며(선택)</strong>, <strong>필요한 만큼 되풀이하는(반복)</strong> 세 가지 구조의 조합입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg">1. Sequence</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">순차 구조</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  명령어들이 적힌 순서대로 위에서 아래로 차례차례 한 줄씩 실행되는 가장 기본적이고 직관적인 흐름입니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                1. 칫솔에 치약 짜기<br />2. 3분간 양치하기<br />3. 물로 입 헹구기
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-700 rounded-lg">2. Selection</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">선택 구조</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  주어진 조건이 참(True)인지 거짓(False)인지에 따라 서로 다른 명령문으로 길을 나누어 실행합니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                if (비가 오는가?) &#123;<br />&nbsp;&nbsp;우산 챙기기<br />&#125; else &#123;<br />&nbsp;&nbsp;모자 쓰기<br />&#125;
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg">3. Iteration</span>
                <h4 className="text-lg font-bold text-slate-800 my-2">반복 구조</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  같은 명령을 매번 새로 적지 않고, 정해진 횟수나 특정 조건이 만족되는 동안 되풀이하여 효율을 극대화합니다.
                </p>
              </div>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-700 font-mono">
                repeat 10 times &#123;<br />&nbsp;&nbsp;줄넘기 1번 뛰기<br />&#125;
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="button"
              onClick={() => setActiveTab('practice')}
              className="h-14 px-8 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-100 flex items-center space-x-2 transition-all"
            >
              <span>2단계 로봇 미로 탈출 실습 하러가기</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* 2단계: 로봇 블록 코딩 실습 */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">미션 실습</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">로봇을 목적지 깃발(🏁)까지 이동시키기</h3>
                <p className="text-xs text-slate-500 mt-1">
                  명령 블록들을 클릭하여 대기열에 넣은 후 [실행하기]를 눌러보세요. 벽(🧱)을 피해 깃발에 도달하면 성공!
                </p>
              </div>
              {missionSuccess && (
                <span className="flex items-center space-x-1.5 text-emerald-700 bg-emerald-100 px-3.5 py-2 rounded-2xl font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>미션 클리어!</span>
                </span>
              )}
            </div>

            {/* 그리드 맵 + 제어판 2열 분할 레이아웃 */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* 좌측 5x5 그리드 맵 */}
              <div className="md:col-span-6 flex flex-col items-center p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="grid grid-cols-5 gap-2 w-72 h-72 sm:w-80 sm:h-80">
                  {initialGrid.map((row, rIdx) =>
                    row.map((cell, cIdx) => {
                      const isRobotHere = robotPos.x === cIdx && robotPos.y === rIdx;
                      const isFlagHere = cell === 2;
                      const isWallHere = cell === 1;

                      return (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className={`rounded-xl border flex items-center justify-center font-bold text-xl transition-all ${
                            isRobotHere
                              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 scale-105 border-indigo-700'
                              : isWallHere
                              ? 'bg-slate-700 text-slate-300 border-slate-800'
                              : isFlagHere
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                              : 'bg-white border-slate-200 text-slate-400'
                          }`}
                        >
                          {isRobotHere ? (
                            <Bot className="w-7 h-7 animate-bounce" />
                          ) : isWallHere ? (
                            '🧱'
                          ) : isFlagHere ? (
                            <Flag className="w-6 h-6 text-emerald-600" />
                          ) : (
                            ''
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* 상태 로그 */}
                <div className="mt-4 w-full p-2.5 rounded-xl bg-slate-900 text-slate-200 text-xs font-mono text-center">
                  {simulationLog}
                </div>
              </div>

              {/* 우측 블록 제어판 */}
              <div className="md:col-span-6 flex flex-col space-y-4">
                
                {/* 사용 가능한 블록 선택기 */}
                <div>
                  <span className="text-xs font-bold text-slate-700 mb-2 block">명령 블록 추가 (최대 8개)</span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isRunning}
                      onClick={() => addCommand('FORWARD')}
                      className="p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs font-bold text-left transition-colors"
                    >
                      🚶 앞으로 1칸 이동
                    </button>
                    <button
                      type="button"
                      disabled={isRunning}
                      onClick={() => addCommand('TURN_RIGHT')}
                      className="p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs font-bold text-left transition-colors"
                    >
                      ↪️ 우회전 (90도)
                    </button>
                    <button
                      type="button"
                      disabled={isRunning}
                      onClick={() => addCommand('TURN_LEFT')}
                      className="p-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200 rounded-xl text-xs font-bold text-left transition-colors"
                    >
                      ↩️ 좌회전 (90도)
                    </button>
                    <button
                      type="button"
                      disabled={isRunning}
                      onClick={() => addCommand('REPEAT_3_FORWARD')}
                      className="p-3 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 rounded-xl text-xs font-bold text-left transition-colors"
                    >
                      🔁 [반복] 앞으로 3칸 이동
                    </button>
                  </div>
                </div>

                {/* 등록된 명령 블록 대기열 */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-700">작성된 알고리즘 대기열 ({commandQueue.length}/8)</span>
                    <button
                      type="button"
                      onClick={clearCommands}
                      disabled={isRunning}
                      className="text-xs text-rose-600 hover:underline font-bold"
                    >
                      전체 비우기
                    </button>
                  </div>

                  <div className="min-h-[100px] p-3 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap gap-2 items-start">
                    {commandQueue.length === 0 ? (
                      <span className="text-xs text-slate-400 m-auto">블록을 클릭하여 명령 순서를 조립하세요.</span>
                    ) : (
                      commandQueue.map((cmd, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold shadow-sm"
                        >
                          {idx + 1}. {cmd === 'FORWARD' ? '앞으로 1칸' : cmd === 'TURN_RIGHT' ? '우회전' : cmd === 'TURN_LEFT' ? '좌회전' : '3회 전진'}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* 실행 및 초기화 버튼 */}
                <div className="flex space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={runSimulation}
                    disabled={commandQueue.length === 0 || isRunning}
                    className="flex-1 h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md shadow-emerald-100"
                  >
                    <Play className="w-4 h-4" />
                    <span>{isRunning ? '로봇 작동 중...' : '알고리즘 실행하기'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetRobot}
                    disabled={isRunning}
                    className="h-12 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 font-bold text-xs text-slate-700 flex items-center space-x-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>위치 리셋</span>
                  </button>
                </div>

              </div>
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
          nextLessonId={3}
          onComplete={(score, nextId, essay) => onCompleteLesson(2, score, nextId, essay)}
        />
      )}
    </LessonContainer>
  );
}
