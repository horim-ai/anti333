import React, { useState } from 'react';
import { Award, CheckCircle2, Copy, Sparkles, X, Star, Send, FileSpreadsheet } from 'lucide-react';
import confetti from 'canvas-confetti';
import { sendToGoogleSheet, getSheetUrl } from '../../utils/sheetApi';
import { sendToSupabase, getSupabaseConfig } from '../../utils/supabaseApi';

export default function FinalReportModal({ studentData, onClose }) {
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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

  const handleSubmitToSheet = async () => {
    const sheetUrl = getSheetUrl();
    const supaConfig = getSupabaseConfig();
    if (!sheetUrl && !supaConfig.url) {
      alert('연동된 구글 시트 또는 Supabase 설정이 없습니다. 상단 ⚙️ 설정에서 먼저 등록해 주세요.');
      return;
    }
    setSubmitting(true);
    const promises = [];
    if (sheetUrl) promises.push(sendToGoogleSheet(studentData, true));
    if (supaConfig.url && supaConfig.anonKey) promises.push(sendToSupabase(studentData, true));

    const results = await Promise.all(promises);
    setSubmitting(false);

    if (results.some(r => r.success)) {
      setSubmitSuccess(true);
    } else {
      alert('전송 중 오류가 발생했습니다: ' + (results[0]?.reason || '네트워크 오류'));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        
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
            중학교 정보 '알고리즘과 프로그래밍' 단원 학습 성취 결과입니다.
          </p>
        </div>

        {/* 차시별 점수 현황 카드 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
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
        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 flex items-center justify-between mb-5">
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

        {/* 구글 시트로 직접 과제 제출하기 버튼 */}
        <div className="mb-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-emerald-900 flex items-center space-x-1.5">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              <span>선생님 구글 시트로 실시간 온라인 제출</span>
            </span>
            {submitSuccess && (
              <span className="text-xs font-bold text-emerald-700 bg-emerald-200/80 px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>제출 완료!</span>
              </span>
            )}
          </div>
          <p className="text-xs text-emerald-700 mb-3 leading-relaxed">
            [선생님께 과제 제출하기] 버튼을 누르면 학번, 이름, 4개 차시 점수 및 평균이 선생님의 구글 스프레드시트에 즉시 기록됩니다.
          </p>
          <button
            type="button"
            onClick={handleSubmitToSheet}
            disabled={submitting}
            className={`w-full h-12 rounded-xl font-bold text-sm flex items-center justify-center space-x-2 transition-all shadow-md ${
              submitSuccess
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200 active:scale-[0.98]'
            }`}
          >
            {submitting ? (
              <span>구글 시트로 전송 중...</span>
            ) : submitSuccess ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>선생님 구글 시트에 성공적으로 제출되었습니다! (다시 제출 가능)</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>선생님께 과제 제출하기 (구글 시트 전송)</span>
              </>
            )}
          </button>
        </div>

        {/* 텍스트 코드 복사 (대체 제출 방식) */}
        <div className="p-4 rounded-2xl bg-slate-900 text-slate-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>설문지/패들렛 수동 제출용 확인 코드</span>
            </span>
            <span className="text-[11px] text-slate-500">클립보드 복사</span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-800 text-xs font-mono text-emerald-400 break-all select-all mb-3">
            {submissionCode}
          </div>

          <button
            type="button"
            onClick={handleCopyCode}
            className={`w-full h-11 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 transition-all ${
              copied
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-700 hover:bg-slate-600 text-white'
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
                <span>확인 코드 클립보드 복사</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
}
