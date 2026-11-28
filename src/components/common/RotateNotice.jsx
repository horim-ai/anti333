import React, { useState, useEffect } from 'react';
import { Smartphone } from 'lucide-react';

export default function RotateNotice() {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      // 너비가 900px 미만이고 높이가 너비보다 큰 경우 (세로 모드)
      const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 900;
      setIsPortrait(portrait);
    };

    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  if (!isPortrait) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/95 flex flex-col items-center justify-center p-6 text-white text-center backdrop-blur-md">
      <div className="w-20 h-20 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 flex items-center justify-center mb-6 animate-pulse">
        <Smartphone className="w-10 h-10 text-indigo-400 rotate-90 transform" />
      </div>
      <h2 className="text-2xl font-bold mb-3">화면을 가로로 돌려주세요</h2>
      <p className="text-slate-300 max-w-sm leading-relaxed text-sm">
        본 학습 앱은 <strong>태블릿 가로 화면(1024×768 이상)</strong>에 최적화되어 있습니다. 기기를 가로로 회전하시면 바로 학습을 시작할 수 있습니다.
      </p>
    </div>
  );
}
