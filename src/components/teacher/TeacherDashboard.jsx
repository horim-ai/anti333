import React, { useState, useEffect } from 'react';
import {
  ArrowLeft, Users, Award, CheckCircle2, Search, Download,
  RefreshCw, Trash2, Database, Cloud, Settings, Server, MessageSquare, X
} from 'lucide-react';
import { getAllStudentsData, deleteStudentData } from '../../utils/storage';
import { fetchFromGoogleSheet } from '../../utils/sheetApi';
import { fetchFromSupabase } from '../../utils/supabaseApi';
import TeacherSettingsModal from '../common/TeacherSettingsModal';

export default function TeacherDashboard({ onBack }) {
  const [sourceMode, setSourceMode] = useState('local'); // 'local' | 'supabase' | 'sheet'
  const [localRows, setLocalRows] = useState([]);
  const [supabaseRows, setSupabaseRows] = useState([]);
  const [sheetRows, setSheetRows] = useState([]);
  const [loadingRemote, setLoadingRemote] = useState(false);
  const [remoteMessage, setRemoteMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [selectedEssayStudent, setSelectedEssayStudent] = useState(null);

  const loadLocalData = () => {
    const raw = getAllStudentsData();
    const formatted = raw.map((s) => {
      const lp = s.lessonsProgress || {};
      const s1 = lp[1]?.score || 0;
      const s2 = lp[2]?.score || 0;
      const s3 = lp[3]?.score || 0;
      const s4 = lp[4]?.score || 0;
      const avg = Math.round((s1 + s2 + s3 + s4) / 4);
      const completedCount = [1, 2, 3, 4].filter(id => lp[id]?.completed).length;
      const essays = {
        1: lp[1]?.essay || null,
        2: lp[2]?.essay || null,
        3: lp[3]?.essay || null,
        4: lp[4]?.essay || null
      };
      const essayCount = Object.values(essays).filter(Boolean).length;

      return {
        studentId: s.studentId,
        studentName: s.studentName || '-',
        score1: s1,
        score2: s2,
        score3: s3,
        score4: s4,
        avgScore: avg,
        completedCount,
        completedText: `${completedCount}/4`,
        statusText: completedCount === 4 ? '단원완료' : '학습진행중',
        essays,
        essayCount,
        timestamp: s.lastUpdatedAt
          ? new Date(s.lastUpdatedAt).toLocaleString('ko-KR')
          : s.createdAt
          ? new Date(s.createdAt).toLocaleString('ko-KR')
          : '-'
      };
    });
    setLocalRows(formatted);
  };

  useEffect(() => {
    loadLocalData();
  }, []);

  const handleFetchSupabase = async () => {
    setSourceMode('supabase');
    setLoadingRemote(true);
    setRemoteMessage('');
    const res = await fetchFromSupabase();
    setLoadingRemote(false);
    if (res.success) {
      setSupabaseRows(res.data);
      if (res.data.length === 0) {
        setRemoteMessage('Supabase 테이블에 아직 저장된 학생 데이터가 없습니다.');
      }
    } else {
      setSupabaseRows([]);
      setRemoteMessage(res.reason || 'Supabase 데이터를 불러오지 못했습니다.');
    }
  };

  const handleFetchSheet = async () => {
    setSourceMode('sheet');
    setLoadingRemote(true);
    setRemoteMessage('');
    const res = await fetchFromGoogleSheet();
    setLoadingRemote(false);
    if (res.success) {
      setSheetRows(res.data);
      if (res.data.length === 0) {
        setRemoteMessage('구글 시트에 아직 기록된 학생 데이터가 없습니다.');
      }
    } else {
      setSheetRows([]);
      setRemoteMessage(res.reason || '구글 시트에서 데이터를 불러오지 못했습니다.');
    }
  };

  const handleDeleteLocal = (studentId) => {
    if (window.confirm(`학번 [${studentId}] 학생의 이 기기 저장 기록을 삭제할까요?`)) {
      deleteStudentData(studentId);
      loadLocalData();
    }
  };

  const activeRows =
    sourceMode === 'local' ? localRows : sourceMode === 'supabase' ? supabaseRows : sheetRows;

  const filteredRows = activeRows.filter((row) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      String(row.studentId).toLowerCase().includes(q) ||
      String(row.studentName).toLowerCase().includes(q)
    );
  });

  // 통계 계산
  const totalStudents = activeRows.length;
  const completedStudents = activeRows.filter(
    r => r.completedCount === 4 || r.completedText === '4/4' || r.statusText === '최종제출완료' || r.statusText === '단원완료'
  ).length;
  const classAvg = totalStudents > 0
    ? Math.round(activeRows.reduce((acc, r) => acc + Number(r.avgScore || 0), 0) / totalStudents)
    : 0;

  // CSV(엑셀) 다운로드
  const handleDownloadCSV = () => {
    if (filteredRows.length === 0) {
      alert('내보낼 학생 데이터가 없습니다.');
      return;
    }
    const headers = ['학번', '이름', '1차시', '2차시', '3차시', '4차시', '평균점수', '완료차시', '상태', '최근기록일시'];
    const csvLines = [
      headers.join(','),
      ...filteredRows.map(r => [
        `"${r.studentId}"`,
        `"${r.studentName}"`,
        r.score1,
        r.score2,
        r.score3,
        r.score4,
        r.avgScore,
        `"${r.completedText}"`,
        `"${r.statusText}"`,
        `"${r.timestamp}"`
      ].join(','))
    ];
    const bom = '\uFEFF';
    const blob = new Blob([bom + csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `호림T_알고리즘단원_학습결과_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* 상단 타이틀 & 제어 바 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onBack}
            className="h-11 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>초기화면으로</span>
          </button>
          <div>
            <span className="text-xs font-extrabold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-md">호림T 교사 전용 (v0.7)</span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">학생 학습 결과 조회 대시보드</h2>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowSettings(true)}
            className="h-11 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-sm"
          >
            <Settings className="w-4 h-4 text-slate-500" />
            <span>AI · DB · 시트 설정</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCSV}
            className="h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-emerald-100 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>엑셀(CSV) 다운로드</span>
          </button>
        </div>
      </div>

      {/* 학급 요약 카드 3종 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">조회된 참여 학생</div>
            <div className="text-2xl font-extrabold text-slate-900">{totalStudents}명</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">전체 4차시 완료</div>
            <div className="text-2xl font-extrabold text-emerald-700">{completedStudents}명</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-semibold text-slate-500">전체 평균 점수</div>
            <div className="text-2xl font-extrabold text-indigo-700">{classAvg}점</div>
          </div>
        </div>
      </div>

      {/* 데이터 소스 전환 탭 & 검색창 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          <div className="flex flex-wrap bg-slate-100 p-1 rounded-2xl gap-1 self-start">
            <button
              type="button"
              onClick={() => { setSourceMode('local'); setRemoteMessage(''); loadLocalData(); }}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sourceMode === 'local'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>이 기기 저장 ({localRows.length})</span>
            </button>
            <button
              type="button"
              onClick={handleFetchSupabase}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sourceMode === 'supabase'
                  ? 'bg-white text-violet-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>Supabase DB 불러오기</span>
            </button>
            <button
              type="button"
              onClick={handleFetchSheet}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                sourceMode === 'sheet'
                  ? 'bg-white text-emerald-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Cloud className="w-4 h-4" />
              <span>구글 시트 불러오기</span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="학번 또는 이름 검색..."
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 text-xs font-medium outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (sourceMode === 'local') loadLocalData();
                else if (sourceMode === 'supabase') handleFetchSupabase();
                else handleFetchSheet();
              }}
              className="w-10 h-10 rounded-xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center text-slate-600"
              title="새로고침"
            >
              <RefreshCw className={`w-4 h-4 ${loadingRemote ? 'animate-spin text-indigo-600' : ''}`} />
            </button>
          </div>
        </div>

        {sourceMode !== 'local' && remoteMessage && (
          <div className="m-4 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2">
            <span>{remoteMessage}</span>
            {sourceMode === 'supabase' && (
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold shrink-0"
              >
                Supabase 설정하기
              </button>
            )}
          </div>
        )}

        {/* 결과 테이블 */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                <th className="py-3.5 px-5">학번</th>
                <th className="py-3.5 px-4">이름</th>
                <th className="py-3.5 px-3 text-center">1차시</th>
                <th className="py-3.5 px-3 text-center">2차시</th>
                <th className="py-3.5 px-3 text-center">3차시</th>
                <th className="py-3.5 px-3 text-center">4차시</th>
                <th className="py-3.5 px-4 text-center">평균</th>
                <th className="py-3.5 px-4 text-center">서답형</th>
                <th className="py-3.5 px-4 text-center">상태</th>
                <th className="py-3.5 px-4">최근 기록</th>
                {sourceMode === 'local' && <th className="py-3.5 px-4 text-center">관리</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {loadingRemote ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-400 text-xs">
                    데이터를 불러오는 중입니다...
                  </td>
                </tr>
              ) : filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={11} className="py-12 text-center text-slate-400 text-xs">
                    표시할 학생 학습 결과가 없습니다.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr key={row.studentId} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-5 font-mono font-extrabold text-indigo-900">{row.studentId}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{row.studentName}</td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">{row.score1}점</td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">{row.score2}점</td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">{row.score3}점</td>
                    <td className="py-3.5 px-3 text-center font-semibold text-slate-700">{row.score4}점</td>
                    <td className="py-3.5 px-4 text-center font-extrabold text-indigo-700">{row.avgScore}점</td>
                    <td className="py-3.5 px-4 text-center">
                      {sourceMode === 'local' ? (
                        <button
                          type="button"
                          onClick={() => setSelectedEssayStudent(row)}
                          className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                            row.essayCount > 0
                              ? 'bg-violet-100 text-violet-800 hover:bg-violet-200'
                              : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                          }`}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{row.essayCount}/4 보기</span>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        row.completedText === '4/4' || row.statusText === '최종제출완료' || row.statusText === '단원완료'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {row.completedText} ({row.statusText})
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500">{row.timestamp}</td>
                    {sourceMode === 'local' && (
                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => handleDeleteLocal(row.studentId)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="기록 삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 서답형 답안 및 AI 피드백 상세 모달 */}
      {selectedEssayStudent && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[88vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedEssayStudent(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mb-5">
              <span className="text-xs font-bold text-violet-700 bg-violet-100 px-2.5 py-1 rounded-lg">서답형 답안 & AI 피드백 확인</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                학번 {selectedEssayStudent.studentId} · {selectedEssayStudent.studentName} 학생
              </h3>
            </div>

            <div className="space-y-4">
              {[1, 2, 3, 4].map((lessonId) => {
                const essay = selectedEssayStudent.essays?.[lessonId];
                return (
                  <div key={lessonId} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-indigo-700">{lessonId}차시 서답형</span>
                      {essay ? (
                        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          essay.checked ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-100 text-indigo-800'
                        }`}>
                          {essay.checked ? '✅ 학생 확인 체크됨' : '작성 완료'}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">미작성</span>
                      )}
                    </div>
                    {essay ? (
                      <div className="space-y-2 text-xs">
                        <div className="font-semibold text-slate-600">{essay.question}</div>
                        <div className="p-3 bg-white rounded-xl border border-slate-200 text-slate-900 font-medium">
                          {essay.answer}
                        </div>
                        <div className="p-2.5 bg-violet-50 rounded-xl border border-violet-200 text-violet-900">
                          <strong>AI 피드백:</strong> {essay.feedback}
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400">아직 서답형 답안을 제출하지 않았습니다.</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {showSettings && (
        <TeacherSettingsModal onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}
