import React, { useState } from 'react';
import { Award, CheckCircle2, Copy, Sparkles, X, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalReportModal({ studentData, onClose }) {
  const [copied, setCopied] = useState(false);

  // 성취도 및 통계 계산
  const lessonsProgress = studentData?.lessonsProgress || {};
  const scores = [
    lessonsProgress[1]?.score || 0,
    lessonsProgress[2]?.score || 0,
    lessonsProgress[3]?.score || 0,
    lessonsProgress[4]?.score || 0
  ];
  const completedCount = Object.values(lessonsProgress).filter(l => l.completed).length;
  const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / 4);

  // 폭죽 효과 트리거
  React.useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.log('Confetti effect');
    }
  }, []);

  // 교사 제출용 고유 확인 코드 생성
  // 형식: [학번:XXXX|이름:XXX|완료:4/4|평균:XX점|확인코드:ALG-XXXX]
  const checksum = ((parseInt(studentData?.studentId || '1000', 10) * 7 + avgScore * 13) % 9999).toString().padStart(4, '0');
  const submissionCode = `[학번:${studentData?.studentId}|이름:${studentData?.studentName}|차시완료:${completedCount}/4|평균점수:${avgScore}점|검증코드:ALG-${checksum}]`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(submissionCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      alert('복사에 실패했습니다. 아래 코드를 직접 드래그하여 복사하세요: \n' + submissionCode);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* 닫기 버튼 */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 상단 축하 배너 */}
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-amber-200">
            <Award className="w-9 h-9" />
          </div>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">단원 학습 최종 성취 리포트</span>
          <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
            축하합니다, {studentData?.studentName} 학생!
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            중학교 정보 '알고리즘과 프로그래밍' 4개 차시 학습을 모두 이수하였습니다.
          </p>
        </div>

        {/* 차시별 점수 현황 카드 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { id: 1, title: '1차시', name: '문제 분해' },
            { id: 2, title: '2차시', name: '제어 구조' },
            { id: 3, title: '3차시', name: '변수·리스트' },
            { id: 4, title: '4차시', name: '디버깅' }
          ].map((item) => {
            const score = lessonsProgress[item.id]?.score || 0;
            return (
              <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                <div className="text-[11px] font-bold text-slate-400">{item.title}</div>
                <div className="text-xs font-bold text-slate-700 truncate">{item.name}</div>
                <div className="text-xl font-extrabold text-indigo-950 mt-1.5">{score}점</div>
                <div className="flex justify-center space-x-0.5 mt-1">
                  {[...Array(score >= 90 ? 3 : score >= 60 ? 2 : 1)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* 종합 점수 및 완료 통계 */}
        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 flex items-center justify-between mb-6">
          <div>
            <div className="text-xs text-indigo-600 font-semibold">학습자 정보</div>
            <div className="text-base font-extrabold text-indigo-950">
              학번 {studentData?.studentId} · {studentData?.studentName}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-indigo-600 font-semibold">종합 평균 점수</div>
            <div className="text-2xl font-black text-indigo-700">{avgScore}점 / 100점</div>
          </div>
        </div>

        {/* 교사 제출용 결과 코드 복사 영역 */}
        <div className="p-4 rounded-2xl bg-slate-900 text-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>수업 과제 제출용 결과 코드</span>
            </span>
            <span className="text-[11px] text-slate-500">구글 설문지 / 패들렛 제출용</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-800 text-xs font-mono text-emerald-400 break-all select-all mb-3">
            {submissionCode}
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className={`w-full h-12 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
            }`}
          >
            {copied ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>클립보드에 복사 완료!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>제출 결과 코드 복사하기</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
