import React, { useState } from 'react';
import { X, Save, CheckCircle2, FileSpreadsheet, HelpCircle, Database, Copy, Sparkles } from 'lucide-react';
import { getSheetUrl, setSheetUrl, sendToGoogleSheet } from '../../utils/sheetApi';
import { getSupabaseConfig, setSupabaseConfig, sendToSupabase } from '../../utils/supabaseApi';
import { getGeminiApiKey, setGeminiApiKey } from '../../utils/geminiApi';

export default function TeacherSettingsModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('gemini'); // 'gemini' | 'supabase' | 'sheet'

  // Gemini 상태
  const [geminiKey, setGeminiKeyInput] = useState(getGeminiApiKey());
  const [geminiSaved, setGeminiSaved] = useState(false);

  // 구글 시트 상태
  const [sheetUrlInput, setSheetUrlInput] = useState(getSheetUrl());
  const [sheetSaved, setSheetSaved] = useState(false);
  const [sheetTesting, setSheetTesting] = useState(false);
  const [sheetTestResult, setSheetTestResult] = useState(null);

  // Supabase 상태
  const initialSupa = getSupabaseConfig();
  const [supaUrl, setSupaUrl] = useState(initialSupa.url);
  const [supaKey, setSupaKey] = useState(initialSupa.anonKey);
  const [supaSaved, setSupaSaved] = useState(false);
  const [supaTesting, setSupaTesting] = useState(false);
  const [supaTestResult, setSupaTestResult] = useState(null);
  const [sqlCopied, setSqlCopied] = useState(false);

  const [showGuide, setShowGuide] = useState(false);

  const sqlSnippet = `CREATE TABLE IF NOT EXISTS public.student_results (
  student_id TEXT PRIMARY KEY,
  student_name TEXT NOT NULL DEFAULT '',
  score1 INTEGER NOT NULL DEFAULT 0,
  score2 INTEGER NOT NULL DEFAULT 0,
  score3 INTEGER NOT NULL DEFAULT 0,
  score4 INTEGER NOT NULL DEFAULT 0,
  avg_score INTEGER NOT NULL DEFAULT 0,
  completed_count INTEGER NOT NULL DEFAULT 0,
  is_final_submitted BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.student_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public select" ON public.student_results FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON public.student_results FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON public.student_results FOR UPDATE USING (true) WITH CHECK (true);`;

  const handleSaveGemini = () => {
    setGeminiApiKey(geminiKey);
    setGeminiSaved(true);
    setTimeout(() => setGeminiSaved(false), 2000);
  };

  const handleSaveSupabase = () => {
    setSupabaseConfig(supaUrl, supaKey);
    setSupaSaved(true);
    setTimeout(() => setSupaSaved(false), 2000);
  };

  const handleTestSupabase = async () => {
    if (!supaUrl.trim() || !supaKey.trim()) {
      alert('Supabase Project URL과 Anon Key를 모두 입력해주세요.');
      return;
    }
    setSupabaseConfig(supaUrl, supaKey);
    setSupaTesting(true);
    setSupaTestResult(null);

    const dummyData = {
      studentId: '9999',
      studentName: 'Supabase테스트',
      lessonsProgress: {
        1: { completed: true, score: 100 },
        2: { completed: true, score: 100 },
        3: { completed: true, score: 100 },
        4: { completed: true, score: 100 }
      }
    };

    const res = await sendToSupabase(dummyData, false);
    setSupaTesting(false);
    if (res.success) {
      setSupaTestResult('성공: Supabase student_results 테이블에 테스트 데이터가 저장되었습니다!');
    } else {
      setSupaTestResult(`실패: ${res.reason || '연결 또는 테이블 생성 여부를 확인하세요.'}`);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(sqlSnippet);
      setSqlCopied(true);
      setTimeout(() => setSqlCopied(false), 2000);
    } catch (e) {
      alert('SQL 복사 실패');
    }
  };

  const handleSaveSheet = () => {
    setSheetUrl(sheetUrlInput);
    setSheetSaved(true);
    setTimeout(() => setSheetSaved(false), 2000);
  };

  const handleTestSheet = async () => {
    if (!sheetUrlInput.trim()) {
      alert('구글 시트 웹 앱 URL을 먼저 입력해주세요.');
      return;
    }
    setSheetUrl(sheetUrlInput);
    setSheetTesting(true);
    setSheetTestResult(null);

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
    setSheetTesting(false);
    if (res.success) {
      setSheetTestResult('성공: 구글 시트로 테스트 데이터가 전송되었습니다!');
    } else {
      setSheetTestResult(`실패: ${res.reason || '전송 실패'}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        
        {/* 닫기 버튼 */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
            {activeTab === 'gemini' ? (
              <Sparkles className="w-6 h-6" />
            ) : activeTab === 'supabase' ? (
              <Database className="w-6 h-6" />
            ) : (
              <FileSpreadsheet className="w-6 h-6" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">교사용 AI · DB · 시트 연동 설정</h3>
            <p className="text-xs text-slate-500">제미나이 AI 피드백 키와 Supabase DB, 구글 시트를 설정합니다.</p>
          </div>
        </div>

        {/* 3개 탭 선택 */}
        <div className="flex bg-slate-100 p-1 rounded-2xl space-x-1 mb-5">
          <button
            type="button"
            onClick={() => { setActiveTab('gemini'); setShowGuide(false); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              activeTab === 'gemini' ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gemini AI 설정</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('supabase'); setShowGuide(false); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              activeTab === 'supabase' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Supabase DB</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('sheet'); setShowGuide(false); }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 transition-all ${
              activeTab === 'sheet' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>구글 시트</span>
          </button>
        </div>

        {/* Gemini AI 설정 탭 */}
        {activeTab === 'gemini' && (
          <div>
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Google Gemini API Key (Google AI Studio 발급):
              </label>
              <input
                type="password"
                value={geminiKey}
                onChange={(e) => setGeminiKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full h-12 px-4 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-violet-600"
              />
              <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                * 서답형 문항에서 학생이 [제미나이 AI 피드백 받기]를 누르면 <code>gemini-2.5-flash</code> 모델이 맞춤형 칭찬과 보완점을 생성합니다.<br />
                * API 키를 등록하지 않아도 기본 스마트 분석 피드백은 정상 작동합니다.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSaveGemini}
              className="w-full h-11 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
            >
              {geminiSaved ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                  <span>Gemini API 키 저장 완료!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Gemini API 키 저장하기</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Supabase 설정 탭 */}
        {activeTab === 'supabase' && (
          <div>
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Supabase Project URL:
                </label>
                <input
                  type="url"
                  value={supaUrl}
                  onChange={(e) => setSupaUrl(e.target.value)}
                  placeholder="https://xxxxxxxxxxxx.supabase.co"
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-indigo-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Supabase Anon Public Key:
                </label>
                <input
                  type="text"
                  value={supaKey}
                  onChange={(e) => setSupaKey(e.target.value)}
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..."
                  className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-indigo-600"
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={handleSaveSupabase}
                className="flex-1 h-11 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
              >
                {supaSaved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Supabase 설정 저장 완료!</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Supabase 저장하기</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleTestSupabase}
                disabled={supaTesting}
                className="px-4 h-11 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 transition-all"
              >
                {supaTesting ? '테스트 중...' : 'DB 연결 테스트'}
              </button>
            </div>

            {supaTestResult && (
              <div className={`p-3 rounded-xl text-xs mb-4 ${supaTestResult.startsWith('성공') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                {supaTestResult}
              </div>
            )}

            <div className="pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowGuide(!showGuide)}
                className="text-xs font-bold text-indigo-600 hover:underline flex items-center space-x-1"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showGuide ? 'Supabase 설정 방법 접기' : 'Supabase 테이블 생성 SQL 및 연동 방법 보기'}</span>
              </button>

              {showGuide && (
                <div className="mt-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-2.5">
                  <div className="font-bold text-slate-800">📌 Supabase 연동 순서:</div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-700">
                    <li>Supabase 프로젝트 → [SQL Editor]에서 아래 SQL을 실행해 테이블 생성</li>
                    <li>[Project Settings] → [API]에서 Project URL과 anon key 복사</li>
                    <li>위 입력창에 붙여넣고 저장하거나 Vercel 환경변수(<code>VITE_SUPABASE_URL</code>, <code>VITE_SUPABASE_ANON_KEY</code>)에 등록</li>
                  </ol>
                  <div className="relative">
                    <pre className="p-3 bg-slate-900 text-emerald-400 rounded-xl text-[10px] font-mono overflow-x-auto max-h-36">
                      {sqlSnippet}
                    </pre>
                    <button
                      type="button"
                      onClick={handleCopySql}
                      className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Copy className="w-3 h-3" />
                      <span>{sqlCopied ? '복사됨!' : 'SQL 복사'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 구글 시트 설정 탭 */}
        {activeTab === 'sheet' && (
          <div>
            <div className="mb-4">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Google Apps Script 웹 앱 배포 URL:
              </label>
              <input
                type="url"
                value={sheetUrlInput}
                onChange={(e) => setSheetUrlInput(e.target.value)}
                placeholder="https://script.google.com/macros/s/.../exec"
                className="w-full h-12 px-4 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-indigo-600"
              />
            </div>

            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={handleSaveSheet}
                className="flex-1 h-11 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-sm"
              >
                {sheetSaved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-200" />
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
                onClick={handleTestSheet}
                disabled={sheetTesting}
                className="px-4 h-11 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-xs text-slate-700 transition-all"
              >
                {sheetTesting ? '전송 시험 중...' : '연결 테스트'}
              </button>
            </div>

            {sheetTestResult && (
              <div className={`p-3 rounded-xl text-xs mb-4 ${sheetTestResult.startsWith('성공') ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                {sheetTestResult}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
