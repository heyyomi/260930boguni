import React, { useEffect, useState } from 'react';
import { Sparkles, Snowflake, Gift, X, Award, TreePine } from 'lucide-react';
import { ClaimRecord } from '../types';
import { triggerConfetti, playAudioFeedback } from '../utils/effects';

interface SmartboardCelebrationOverlayProps {
  claim: ClaimRecord | null;
  onClose: () => void;
  autoCloseSeconds?: number;
}

const SNOW_PARTICLES = [
  { left: '8%', delay: '0s', duration: '7s', size: 'w-2 h-2' },
  { left: '22%', delay: '1.2s', duration: '9s', size: 'w-1.5 h-1.5' },
  { left: '38%', delay: '0.5s', duration: '8s', size: 'w-2.5 h-2.5' },
  { left: '54%', delay: '1.8s', duration: '7.5s', size: 'w-2 h-2' },
  { left: '72%', delay: '0.8s', duration: '8.5s', size: 'w-1.5 h-1.5' },
  { left: '88%', delay: '0.2s', duration: '7.8s', size: 'w-2 h-2' },
];

export const SmartboardCelebrationOverlay: React.FC<SmartboardCelebrationOverlayProps> = ({
  claim,
  onClose,
  autoCloseSeconds = 2,
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState<number>(autoCloseSeconds);

  useEffect(() => {
    if (!claim) return;

    setSecondsRemaining(autoCloseSeconds);

    const isTopRank = claim.prizeRank <= 2;
    triggerConfetti(isTopRank);
    playAudioFeedback(isTopRank ? 'grand' : 'success');

    const timeout = setTimeout(() => {
      onClose();
    }, autoCloseSeconds * 1000);

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [claim?.id, autoCloseSeconds, onClose]);

  if (!claim) return null;

  const isFirstPrize = claim.prizeRank === 1;
  const isSecondPrize = claim.prizeRank === 2;

  const recipientLabel =
    claim.userType === 'student'
      ? `${claim.grade}학년 ${claim.classNum}반`
      : `${claim.role || '교직원'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`relative overflow-hidden w-full max-w-2xl text-center rounded-3xl p-8 sm:p-12 shadow-2xl border-4 transition-all transform animate-in zoom-in-90 duration-300 ${
          isFirstPrize
            ? 'bg-linear-to-b from-amber-500 via-rose-700 to-rose-900 border-amber-300 text-white shadow-amber-500/40'
            : isSecondPrize
            ? 'bg-linear-to-b from-rose-600 via-rose-700 to-rose-950 border-rose-300 text-white shadow-rose-500/40'
            : 'bg-linear-to-b from-emerald-800 via-emerald-900 to-slate-950 border-amber-300/80 text-white shadow-emerald-900/50'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Snowfall Accent */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {SNOW_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className={`snow-flake absolute top-0 rounded-full bg-white/75 ${p.size}`}
              style={{
                left: p.left,
                ['--snow-delay' as string]: p.delay,
                ['--snow-duration' as string]: p.duration,
              }}
            />
          ))}
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          title="닫기"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Centerpiece Holiday Icon */}
        <div className="relative z-10 flex justify-center -mt-4 mb-4">
          <div
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-xl ring-8 transition-transform animate-bounce ${
              isFirstPrize
                ? 'bg-amber-100 text-amber-600 ring-amber-300/40'
                : isSecondPrize
                ? 'bg-rose-100 text-rose-700 ring-rose-300/40'
                : 'bg-white text-emerald-800 ring-white/20'
            }`}
          >
            {isFirstPrize ? (
              <Snowflake className="w-14 h-14 sm:w-16 sm:h-16 text-amber-600" />
            ) : isSecondPrize ? (
              <Gift className="w-14 h-14 sm:w-16 sm:h-16 text-rose-700" />
            ) : (
              <TreePine className="w-14 h-14 sm:w-16 sm:h-16 text-emerald-800" />
            )}
          </div>
        </div>

        {/* Sub Header Kicker */}
        <p className="relative z-10 inline-flex items-center gap-2 text-sm sm:text-base font-bold tracking-wide text-amber-200 mb-3">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>12월 크리스마스 보건교육 퀴즈 실시간 당첨!</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </p>

        {/* Recipient Details */}
        <div className="relative z-10 space-y-2 mb-6">
          <p className="text-xl sm:text-2xl font-bold text-white/90">
            {recipientLabel}
          </p>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white drop-shadow-md">
            {claim.name} {claim.userType === 'student' ? '학생' : '선생님'}
          </h2>
        </div>

        {/* Prize Banner Card */}
        <div className="relative z-10 bg-white/12 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/25 shadow-inner space-y-2 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-amber-200">
            <Award className="w-4 h-4 text-amber-300" />
            <span>{claim.prizeRank}등 크리스마스 선물</span>
            {claim.prizeRank === 1 && <span>· 특상</span>}
          </div>

          <div className="text-3xl sm:text-5xl font-black tracking-tight text-amber-300 drop-shadow-lg">
            {claim.prizeName}
          </div>

          <p className="text-sm sm:text-base text-white/85 font-medium">
            메리 크리스마스! 상품이 정상 지급 등록되었습니다.
          </p>
        </div>

        {/* Bottom Bar: Device Info & Auto-close timer */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-white/80 pt-2 border-t border-white/20">
          <span className="font-medium tabular-nums">
            접수 기기: {claim.deviceLabel} ({claim.formattedTime})
          </span>

          <div className="flex items-center gap-3">
            <span className="font-semibold text-white/90 tabular-nums">
              {secondsRemaining}초 후 다음으로 전환
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white text-slate-900 font-bold rounded-xl hover:bg-amber-50 active:scale-95 transition-all shadow-md text-xs sm:text-sm whitespace-nowrap"
            >
              다음 / 확인
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
