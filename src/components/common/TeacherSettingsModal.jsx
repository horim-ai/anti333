import React, { useState } from 'react';
import { X, Save, CheckCircle2, FileSpreadsheet, ExternalLink, HelpCircle } from 'lucide-react';
import { getSheetUrl, setSheetUrl, sendToGoogleSheet } from '../../utils/sheetApi';

export default function TeacherSettingsModal({ onClose }) {
  const [url, setUrl] = useState(getSheetUrl());
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);
  const [showGuide, setShowGuide] = useState(false);

  const handleSave = () => {
    setSheetUrl(url);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTest = async () => {
    if (!url.trim()) {
      alert('구글 시트 웹 앱 URL을 먼저 입력해주세요.');
      return;
    }
    setSheetUrl(url);
    setTesting(true);
    setTestResult(null);

    const dummyData = {
      studentId: '9999',
      studentName: '선생님테스트',
      lessonsProgress: {
        1: { completed: true, score: 100 },
        2: { completed: true, score: 100 },
        3: { completed: true, score: 100 },
        4: { completed: true, score: 100 }
      }
    };

    const res = await sendToGoogleSheet(dummyData, false);
    setTesting(false);
    if (res.success) {
      setTestResult('성공: 구글 시트로 테스트 데이터가 성공적으로 전송되었습니다! 시트를 확인해보세요.');
    } else {
      setTestResult(`실패: ${res.reason || '전송 실패'}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* 닫기 버튼 */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">교사용 구글 시트 연동 설정</h3>
            <p className="text-xs text-slate-500">학생들의 학습 결과와 점수가 저장될 구글 시트를 연동합니다.</p>
          </div>
        </div>

        {/* URL 입력 필드 */}
        <div className="mb-4">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Google Apps Script 웹 앱 배포 URL:
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://script.google.com/macros/s/.../exec"
            className="w-full h-12 px-4 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 transition-all"
          />
          <span className="text-[11px] text-slate-400 mt-1 block">
            * 한번 설정해 두면 이 기기 브라우저에 저장되어 학생들의 점수가 자동으로 시트로 모입니다.
          </span>
        </div>

        {/* 액션 버튼들 */}
        <div className="flex items-center space-x-2 mb-4">
          <button
            type="button"
            onClick={handleSave}
            className="flex-1 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>저장 완료!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>URL 저장하기</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleTest}
            disabled={testing}
            className="px-4 h-11 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 transition-all"
          >
            {testing ? '전송 시험 중...' : '연결 테스트'}
          </button>
        </div>

        {/* 테스트 결과 안내 */}
        {testResult && (
          <div className={`p-3 rounded-xl text-xs mb-4 ${testResult.startsWith('성공') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
            {testResult}
          </div>
        )}

        {/* 설정 도움말 토글 */}
        <div className="pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setShowGuide(!showGuide)}
            className="text-xs font-bold text-indigo-600 hover:underline flex items-center space-x-1"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showGuide ? '구글 시트 연동 방법 접기' : '구글 시트 3분 연동 방법 보기'}</span>
          </button>

          {showGuide && (
            <div className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2 leading-relaxed">
              <div className="font-bold text-slate-800">📌 초간단 연동 순서:</div>
              <ol className="list-decimal list-inside space-y-1 text-slate-700">
                <li>새 구글 스프레드시트 생성</li>
                <li>상단 메뉴 [확장 프로그램] → [Apps Script] 클릭</li>
                <li>프로젝트 폴더의 <code>google-apps-script.js</code> 코드를 복사하여 붙여넣고 저장</li>
                <li>우측 상단 [배포] → [새 배포] → 유형: [웹 앱] 선택</li>
                <li><strong>액세스 권한: [모든 사용자(Anyone)]</strong>로 설정 후 배포 클릭</li>
                <li>생성된 웹 앱 URL을 위 입력창에 붙여넣고 [URL 저장하기] 클릭!</li>
              </ol>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
