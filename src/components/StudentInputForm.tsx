import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Snowflake,
  Gift,
  Music,
  Flower2,
  CupSoda,
  Citrus,
  TreePine,
  Candy,
  Flame,
  Zap,
  Moon,
  CheckCircle2, 
  RotateCcw, 
  User, 
  Briefcase, 
  Check, 
  Trash2, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { ClaimRecord, PrizeStat, UserType } from '../types';
import { PRIZES } from '../constants/prizes';
import { triggerConfetti, playAudioFeedback } from '../utils/effects';
import { ChristmasSkyBanner } from './ChristmasSkyBanner';

interface StudentInputFormProps {
  deviceLabel: string;
  onSelectDeviceLabel: (label: string) => void;
  prizeStats: Record<string, PrizeStat>;
  onSubmitClaim: (record: Omit<ClaimRecord, 'id' | 'timestamp' | 'formattedTime'>) => Promise<boolean>;
  recentClaims: ClaimRecord[];
  onDeleteRecentClaim: (id: string) => void;
}

export const StudentInputForm: React.FC<StudentInputFormProps> = ({
  deviceLabel,
  onSelectDeviceLabel,
  prizeStats,
  onSubmitClaim,
  recentClaims,
  onDeleteRecentClaim,
}) => {
  const [userType, setUserType] = useState<UserType>('student');
  const [grade, setGrade] = useState<number>(1);
  const [classNum, setClassNum] = useState<number>(1);
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<string>('선생님');
  const [selectedPrizeId, setSelectedPrizeId] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [lastSubmitted, setLastSubmitted] = useState<ClaimRecord | null>(null);
  const [autoResetTimer, setAutoResetTimer] = useState<number>(0);

  const nameInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus name field on load or when switching type
  useEffect(() => {
    nameInputRef.current?.focus();
  }, [userType]);

  // Auto-reset timer for the success celebration card (2 seconds fast turnover)
  useEffect(() => {
    if (!lastSubmitted) return;
    setAutoResetTimer(2);
    const timeout = setTimeout(() => {
      setLastSubmitted(null);
    }, 2000);

    const interval = setInterval(() => {
      setAutoResetTimer((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [lastSubmitted]);

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      playAudioFeedback('warning');
      nameInputRef.current?.focus();
      return;
    }

    if (!selectedPrizeId) {
      playAudioFeedback('warning');
      alert('당첨된 상품을 선택해 주세요!');
      return;
    }

    const targetPrize = PRIZES.find((p) => p.id === selectedPrizeId);
    if (!targetPrize) return;

    // Check stock
    const stat = prizeStats[selectedPrizeId];
    if (stat && stat.remainingCount <= 0) {
      playAudioFeedback('warning');
      alert(`[${targetPrize.name}] 상품은 전량 소진되었습니다.`);
      return;
    }

    setIsSubmitting(true);

    try {
      const isGrand = targetPrize.rank <= 2;
      const success = await onSubmitClaim({
        userType,
        grade: userType === 'student' ? grade : undefined,
        classNum: userType === 'student' ? classNum : undefined,
        name: name.trim(),
        role: userType === 'staff' ? role : undefined,
        prizeId: targetPrize.id,
        prizeName: targetPrize.name,
        prizeRank: targetPrize.rank,
        deviceLabel,
      });

      if (success) {
        triggerConfetti(isGrand);
        playAudioFeedback(isGrand ? 'grand' : 'success');

        const submittedRecord: ClaimRecord = {
          id: 'temp',
          timestamp: new Date().toISOString(),
          formattedTime: '방금 전',
          userType,
          grade: userType === 'student' ? grade : undefined,
          classNum: userType === 'student' ? classNum : undefined,
          name: name.trim(),
          role: userType === 'staff' ? role : undefined,
          prizeId: targetPrize.id,
          prizeName: targetPrize.name,
          prizeRank: targetPrize.rank,
          deviceLabel,
        };

        setLastSubmitted(submittedRecord);

        // Reset form for fast queue
        setName('');
        setSelectedPrizeId('');
        nameInputRef.current?.focus();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleManualReset = () => {
    setLastSubmitted(null);
    setName('');
    setSelectedPrizeId('');
    nameInputRef.current?.focus();
  };

  // Helper to render prize icon
  const renderPrizeIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Snowflake':
        return <Snowflake className={className} />;
      case 'Gift':
        return <Gift className={className} />;
      case 'Music':
        return <Music className={className} />;
      case 'Flower2':
        return <Flower2 className={className} />;
      case 'CupSoda':
        return <CupSoda className={className} />;
      case 'Citrus':
        return <Citrus className={className} />;
      case 'TreePine':
        return <TreePine className={className} />;
      case 'Candy':
        return <Candy className={className} />;
      case 'Flame':
        return <Flame className={className} />;
      case 'Zap':
        return <Zap className={className} />;
      case 'Moon':
        return <Moon className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  const getRankAccentColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'text-amber-700';
      case 2:
        return 'text-rose-700';
      case 3:
        return 'text-emerald-800';
      case 4:
        return 'text-pink-700';
      case 5:
        return 'text-sky-700';
      case 6:
        return 'text-green-800';
      case 7:
        return 'text-violet-700';
      case 8:
        return 'text-orange-700';
      case 9:
        return 'text-amber-700';
      case 10:
        return 'text-indigo-700';
      default:
        return 'text-teal-700';
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5">
      
      {/* Bright Starry Christmas Sky Booth Header with Flying Santa & Rudolph */}
      <ChristmasSkyBanner className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 sm:pt-2">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 text-amber-200 flex items-center justify-center shrink-0 shadow-xs">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-200 flex items-center gap-1.5 drop-shadow-xs">
                <span>12월 크리스마스 특별 이벤트</span>
                <span aria-hidden="true">·</span>
                <span>총 {PRIZES.length}종 선물 준비</span>
              </p>
              <h2 className="text-base sm:text-xl font-extrabold text-white tracking-tight mt-0.5 drop-shadow-xs">
                12월 보건교육 퀴즈 상품 수령 데스크
              </h2>
            </div>
          </div>

          {/* Device Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-900/25 backdrop-blur-xs border border-white/25 rounded-xl">
            {(['디벗 1호기', '디벗 2호기'] as const).map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  onSelectDeviceLabel(label);
                  playAudioFeedback('click');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-all ${
                  deviceLabel === label
                    ? 'bg-white text-sky-900 shadow-xs'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </ChristmasSkyBanner>

      {/* Success Celebration Banner */}
      {lastSubmitted && (
        <div className="bg-linear-to-r from-emerald-800 via-emerald-700 to-rose-700 rounded-2xl p-5 text-white shadow-md animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-amber-300 shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs text-amber-100">
                  <span className="font-bold text-white">수령 완료</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{autoResetTimer}초 후 다음 접수 창으로 전환</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mt-0.5">
                  {lastSubmitted.userType === 'student'
                    ? `${lastSubmitted.grade}학년 ${lastSubmitted.classNum}반 ${lastSubmitted.name}`
                    : `${lastSubmitted.role} ${lastSubmitted.name}`}
                  님의 <span className="underline decoration-amber-300 decoration-2 font-black">{lastSubmitted.prizeName}</span> 지급 등록되었습니다!
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={handleManualReset}
              className="shrink-0 px-4 py-2.5 bg-white text-emerald-950 hover:bg-amber-50 active:scale-95 text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>다음 학생 접수</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Registration Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-5 sm:p-7 border border-stone-200/90 shadow-xs space-y-7">
        
        {/* Step 1: User Type Selector (학생 vs 교직원) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-stone-500">
            1단계 · 수령자 구분
          </label>
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-stone-100 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setUserType('student');
                playAudioFeedback('click');
              }}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                userType === 'student'
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <User className="w-4 h-4 text-rose-700" />
              <span>학생 (학년 / 반 / 이름)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setUserType('staff');
                playAudioFeedback('click');
              }}
              className={`flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                userType === 'staff'
                  ? 'bg-white text-emerald-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Briefcase className="w-4 h-4 text-emerald-800" />
              <span>교직원 / 선생님</span>
            </button>
          </div>
        </div>

        {/* Step 2: Information Input depending on User Type */}
        <div className="space-y-4">
          <label className="text-xs font-bold text-stone-500">
            2단계 · 기본 정보 입력
          </label>

          {userType === 'student' ? (
            <div className="space-y-4">
              
              {/* Grade Selector */}
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">학년 선택</span>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setGrade(g);
                        playAudioFeedback('click');
                      }}
                      className={`py-3 rounded-xl text-sm font-bold border transition-all ${
                        grade === g
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs ring-2 ring-emerald-200'
                          : 'bg-white text-slate-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      {g}학년
                    </button>
                  ))}
                </div>
              </div>

              {/* Class Selector (1 ~ 8반) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-stone-600">반 선택</span>
                  <span className="text-xs font-semibold text-emerald-800 tabular-nums">선택: {classNum}반</span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setClassNum(c);
                        playAudioFeedback('click');
                      }}
                      className={`h-12 rounded-xl text-sm font-semibold border tabular-nums transition-all ${
                        classNum === c
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs ring-2 ring-emerald-200'
                          : 'bg-white text-slate-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      {c}반
                    </button>
                  ))}
                </div>
              </div>

              {/* Student Name */}
              <div className="space-y-1.5">
                <label htmlFor="student-name" className="text-xs font-medium text-stone-600">
                  학생 이름
                </label>
                <div className="relative">
                  <input
                    ref={nameInputRef}
                    id="student-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="이름 입력 (예: 홍길동)"
                    className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl text-base sm:text-lg font-medium text-slate-900 placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 transition-all"
                  />
                  {name && (
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        nameInputRef.current?.focus();
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-md transition-colors"
                    >
                      지우기
                    </button>
                  )}
                </div>
              </div>

            </div>
          ) : (
            /* Staff Input Section */
            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-medium text-stone-600">직책 및 소속</span>
                <div className="grid grid-cols-2 gap-3">
                  {['선생님', '교직원'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setRole(r);
                        playAudioFeedback('click');
                      }}
                      className={`py-3.5 rounded-xl text-sm font-bold border transition-all ${
                        role === r
                          ? 'bg-emerald-800 text-white border-emerald-800 shadow-xs ring-2 ring-emerald-200'
                          : 'bg-white text-slate-700 border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="staff-name" className="text-xs font-medium text-stone-600">
                  선생님 / 교직원 성함
                </label>
                <div className="relative">
                  <input
                    ref={nameInputRef}
                    id="staff-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="성함 입력 (예: 김선생, 박행정)"
                    className="w-full px-4 py-3.5 bg-stone-50 border border-stone-200 rounded-xl text-base sm:text-lg font-medium text-slate-900 placeholder:text-stone-400 focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-700 focus:border-emerald-700 transition-all"
                  />
                  {name && (
                    <button
                      type="button"
                      onClick={() => {
                        setName('');
                        nameInputRef.current?.focus();
                      }}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold px-2.5 py-1 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-md transition-colors"
                    >
                      지우기
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Step 3: 10-Item Christmas Prize Selection Grid */}
        <div className="space-y-3 pt-2 border-t border-stone-100">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-stone-500">
              3단계 · 크리스마스 당첨 상품 선택 (총 {PRIZES.length}종류)
            </label>
            <span className="text-xs text-stone-500">
              터치하여 당첨 상품을 지정하세요
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PRIZES.map((prize) => {
              const stat = prizeStats[prize.id];
              const remaining = stat ? stat.remainingCount : prize.quota;
              const isSoldOut = remaining <= 0;
              const isSelected = selectedPrizeId === prize.id;
              const isTopRank = prize.rank <= 2;

              return (
                <button
                  key={prize.id}
                  type="button"
                  disabled={isSoldOut}
                  onClick={() => {
                    if (isSoldOut) {
                      playAudioFeedback('warning');
                      return;
                    }
                    setSelectedPrizeId(prize.id);
                    playAudioFeedback(isTopRank ? 'grand' : 'click');
                  }}
                  className={`group relative text-left p-3 rounded-2xl border transition-all flex flex-col justify-between min-h-[104px] ${
                    isSoldOut
                      ? 'bg-stone-50 border-stone-200 opacity-55 cursor-not-allowed'
                      : isSelected
                      ? 'bg-rose-50/85 border-rose-600 shadow-sm ring-2 ring-rose-500/25'
                      : prize.rank === 1
                      ? 'bg-amber-50/40 border-amber-200/90 hover:border-amber-300 hover:bg-amber-50/70'
                      : 'bg-white border-stone-200/90 hover:border-sky-300 hover:bg-sky-50/30'
                  }`}
                >
                  {/* Top Row: Rank + Stock */}
                  <div className="flex items-center justify-between gap-1.5 pr-5">
                    <span className={`text-[11px] font-bold tabular-nums ${getRankAccentColor(prize.rank)}`}>
                      {prize.rank}등{prize.isSpecialCombo ? ' ★' : ''}
                    </span>

                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isSoldOut
                          ? 'text-rose-700 font-bold'
                          : remaining <= 2
                          ? 'text-amber-700 font-bold'
                          : 'text-stone-500'
                      }`}
                    >
                      {isSoldOut ? '소진' : `${remaining}/${prize.quota}`}
                    </span>
                  </div>

                  {/* Center: Icon + Prize Name & Description */}
                  <div className="flex items-center gap-2.5 my-2">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-rose-600 text-white'
                          : prize.rank === 1
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-sky-50 text-sky-700 group-hover:bg-sky-100'
                      }`}
                    >
                      {renderPrizeIcon(prize.icon, 'w-4 h-4')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug truncate">
                        {prize.name}
                      </h4>
                      <p className="text-[11px] text-stone-500 leading-tight truncate mt-0.5">
                        {prize.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Selected Checkmark indicator */}
                  {isSelected && (
                    <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-3 h-3" />
                    </div>
                  )}

                  {/* Stock progress bar */}
                  <div className="w-full bg-stone-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isSoldOut
                          ? 'bg-stone-300'
                          : isSelected
                          ? 'bg-rose-600'
                          : 'bg-emerald-600'
                      }`}
                      style={{
                        width: `${Math.min(100, Math.round(((prize.quota - remaining) / prize.quota) * 100))}%`,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting || !name.trim() || !selectedPrizeId}
            className="w-full sm:flex-1 py-4 px-6 bg-linear-to-r from-rose-700 to-red-700 hover:from-rose-600 hover:to-red-600 active:scale-[0.99] text-white font-bold text-base sm:text-lg rounded-2xl shadow-md shadow-rose-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>기록 저장 중...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 text-amber-200" />
                <span>상품 수령 등록 완료</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleManualReset}
            className="w-full sm:w-auto px-5 py-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold rounded-2xl transition-colors flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4 text-stone-500" />
            <span>초기화</span>
          </button>
        </div>

      </form>

      {/* Recent Claims Drawer (on this booth) */}
      {recentClaims.length > 0 && (
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-stone-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-stone-400" />
              <h3 className="text-xs font-bold text-stone-700">
                최근 접수 내역 (오기입 시 바로 취소 가능)
              </h3>
            </div>
            <span className="text-xs text-stone-400 tabular-nums">
              최근 {Math.min(recentClaims.length, 5)}건
            </span>
          </div>

          <div className="divide-y divide-stone-100">
            {recentClaims.slice(0, 5).map((claim) => (
              <div
                key={claim.id}
                className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-semibold text-slate-900 truncate">
                    {claim.userType === 'student'
                      ? `${claim.grade}학년 ${claim.classNum}반 ${claim.name}`
                      : `${claim.role || '교직원'} ${claim.name}`}
                  </span>
                  <span className="text-stone-300" aria-hidden="true">·</span>
                  <span className="font-bold text-rose-800 truncate">
                    {claim.prizeName}
                  </span>
                  <span className="text-stone-400 text-xs hidden sm:inline">
                    ({claim.deviceLabel})
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-stone-400 hidden sm:inline tabular-nums">
                    {claim.formattedTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`'${claim.name}' 수령자의 기록을 삭제(취소)하시겠습니까?`)) {
                        onDeleteRecentClaim(claim.id);
                      }
                    }}
                    title="기록 취소"
                    className="p-1.5 text-stone-400 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
