import React, { useState, useMemo } from 'react';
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
  Maximize2, 
  Minimize2, 
  Printer, 
  Trash2, 
  Search, 
  Filter, 
  RefreshCw, 
  Users, 
  Award, 
  CheckCircle2, 
  Clock, 
  FileSpreadsheet, 
  RotateCcw,
  Plus,
  QrCode
} from 'lucide-react';
import { ClaimRecord, FilterState, PrizeStat, GoogleSheetsConfig } from '../types';
import { PRIZES, TOTAL_PRIZES_QUOTA } from '../constants/prizes';
import { ChristmasSkyBanner } from './ChristmasSkyBanner';

interface TeacherDashboardProps {
  claims: ClaimRecord[];
  prizeStats: Record<string, PrizeStat>;
  onDeleteClaim: (id: string) => void;
  onClearAllClaims: () => void;
  onGenerateSampleData: () => void;
  gasConfig: GoogleSheetsConfig;
  onOpenGasSettings: () => void;
  isSyncing: boolean;
  onManualSync: () => void;
  onLockTeacherMode: () => void;
  onTriggerCelebrationTest?: () => void;
  onOpenQrModal?: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  claims,
  prizeStats,
  onDeleteClaim,
  onClearAllClaims,
  onGenerateSampleData,
  gasConfig,
  onOpenGasSettings: _onOpenGasSettings,
  isSyncing,
  onManualSync,
  onLockTeacherMode,
  onTriggerCelebrationTest,
  onOpenQrModal,
}) => {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({
    userType: 'all',
    grade: 'all',
    classNum: 'all',
    prizeId: 'all',
    searchQuery: '',
  });

  // Toggle Fullscreen for Classroom Smartboard
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Filter Claims
  const filteredClaims = useMemo(() => {
    return claims.filter((claim) => {
      if (filters.userType !== 'all' && claim.userType !== filters.userType) {
        return false;
      }
      if (filters.grade !== 'all' && claim.grade !== filters.grade) {
        return false;
      }
      if (filters.classNum !== 'all' && claim.classNum !== filters.classNum) {
        return false;
      }
      if (filters.prizeId !== 'all') {
        const targetPrize = PRIZES.find((p) => p.id === filters.prizeId);
        if (claim.prizeId !== filters.prizeId && (!targetPrize || claim.prizeName !== targetPrize.name)) {
          return false;
        }
      }
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.trim().toLowerCase();
        const matchesName = claim.name.toLowerCase().includes(query);
        const matchesRole = claim.role ? claim.role.toLowerCase().includes(query) : false;
        const matchesPrize = claim.prizeName.toLowerCase().includes(query);
        if (!matchesName && !matchesRole && !matchesPrize) return false;
      }
      return true;
    });
  }, [claims, filters]);

  // Overall Stats
  const totalClaimed = claims.length;
  const remainingTotal = Math.max(0, TOTAL_PRIZES_QUOTA - totalClaimed);
  const overallPercentage = Math.min(100, Math.round((totalClaimed / TOTAL_PRIZES_QUOTA) * 100));

  // Export CSV
  const handleExportCSV = () => {
    if (claims.length === 0) {
      alert('내보낼 수령 기록이 없습니다.');
      return;
    }

    const headers = ['등록일시', '고유ID', '구분', '학년', '반', '이름', '직책', '당첨상품', '등수', '접수기기'];
    const rows = claims.map((c) => [
      `"${c.formattedTime}"`,
      `"${c.id}"`,
      `"${c.userType === 'student' ? '학생' : '교직원'}"`,
      `"${c.grade || ''}"`,
      `"${c.classNum || ''}"`,
      `"${c.name}"`,
      `"${c.role || ''}"`,
      `"${c.prizeName}"`,
      `"${c.prizeRank}"`,
      `"${c.deviceLabel}"`,
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    link.setAttribute('href', url);
    link.setAttribute('download', `12월보건교육퀴즈_크리스마스_수령현황_${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Print View
  const handlePrint = () => {
    window.print();
  };

  // Helper for Prize Icon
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

  const getRankTextColor = (rank: number) => {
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      
      {/* Bright Starry Christmas Smartboard Top Bar with Flying Santa & Rudolph */}
      <ChristmasSkyBanner className="rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pt-3 sm:pt-2">
          <div>
            <p className="text-xs font-semibold text-amber-200 flex items-center gap-1.5 drop-shadow-xs">
              <span>실시간 전자칠판 모니터링</span>
              <span aria-hidden="true">·</span>
              <span>크리스마스 특별 이벤트</span>
              {gasConfig.isConnected && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-100">구글 시트 연동 중</span>
                </>
              )}
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mt-1 drop-shadow-xs">
              12월 보건교육 퀴즈 실시간 상품 수령 현황
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/90 mt-0.5">
              양쪽 디벗 태블릿에서 접수되는 크리스마스 퀴즈 상품 수령 내역이 실시간으로 집계됩니다
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isFullscreen ? '창 모드' : '칠판 전체화면'}</span>
            </button>

            {onTriggerCelebrationTest && (
              <button
                type="button"
                onClick={onTriggerCelebrationTest}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-amber-300 hover:bg-amber-200 text-slate-950 font-bold text-xs rounded-xl whitespace-nowrap transition-colors shadow-xs"
                title="새 당첨자 발생 시 전자칠판에 뜨는 대형 축하 팝업을 미리 테스트합니다"
              >
                <Sparkles className="w-4 h-4" />
                <span>당첨 연출 테스트</span>
              </button>
            )}

            <button
              type="button"
              onClick={onManualSync}
              disabled={isSyncing}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>새로고침</span>
            </button>

            <button
              type="button"
              onClick={handleExportCSV}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors shadow-xs"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>엑셀(CSV)</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>인쇄</span>
            </button>

            {onOpenQrModal && (
              <button
                type="button"
                onClick={onOpenQrModal}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-xs text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors"
                title="디벗 및 스마트폰 접속용 QR 코드 띄우기"
              >
                <QrCode className="w-4 h-4 text-amber-200" />
                <span>QR 공유</span>
              </button>
            )}

            <button
              type="button"
              onClick={onLockTeacherMode}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-slate-900/30 hover:bg-slate-900/45 text-white font-semibold text-xs rounded-xl whitespace-nowrap transition-colors"
              title="교사 모드 잠금"
            >
              <span>교사 모드 종료</span>
            </button>
          </div>
        </div>
      </ChristmasSkyBanner>

      {/* Primary Key Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Total Quota */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">총 준비 상품</span>
            <Award className="w-4 h-4 text-rose-700" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 tabular-nums">
              {TOTAL_PRIZES_QUOTA}
            </span>
            <span className="text-xs font-bold text-stone-400">개</span>
          </div>
          <p className="text-xs text-stone-400 mt-1">{PRIZES.length}종류 크리스마스 선물</p>
        </div>

        {/* Claimed */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">현재 수령 완료</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-emerald-800 tabular-nums">
              {totalClaimed}
            </span>
            <span className="text-xs font-bold text-stone-400">명</span>
          </div>
          <p className="text-xs text-emerald-800 font-medium mt-1 tabular-nums">
            소진율 {overallPercentage}%
          </p>
        </div>

        {/* Remaining */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs">
          <div className="flex items-center justify-between text-stone-500 mb-2">
            <span className="text-xs font-semibold">잔여 상품</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-black text-rose-700 tabular-nums">
              {remainingTotal}
            </span>
            <span className="text-xs font-bold text-stone-400">개</span>
          </div>
          <p className="text-xs text-stone-400 mt-1">남은 수량 합계</p>
        </div>

        {/* Total Progress Bar */}
        <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-stone-500 mb-1">
              <span className="text-xs font-semibold">전체 배부 진행도</span>
              <span className="text-xs font-bold text-emerald-800 tabular-nums">{overallPercentage}%</span>
            </div>
            <div className="w-full bg-stone-100 rounded-full h-3 overflow-hidden mt-2">
              <div
                className="h-full bg-linear-to-r from-emerald-700 via-amber-500 to-rose-700 rounded-full transition-all duration-500"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-stone-400 mt-2 tabular-nums">
            {remainingTotal === 0 ? '모든 크리스마스 상품이 소진되었습니다!' : `${remainingTotal}개 남음`}
          </p>
        </div>

      </div>

      {/* 11 Prize Inventory Detail Cards (3 balanced rows: 4-4-3) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <span>품목별 잔여 재고 현황</span>
            <span className="text-xs font-medium text-stone-400">· 총 {PRIZES.length}종류</span>
          </h3>
          <span className="text-xs text-stone-500 hidden sm:inline">
            실시간 2대 디벗 자동 동기화
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {PRIZES.map((prize) => {
            const stat = prizeStats[prize.id];
            const claimed = stat ? stat.claimedCount : 0;
            const remaining = stat ? stat.remainingCount : prize.quota;
            const percentage = stat ? stat.percentage : 0;
            const isSoldOut = remaining <= 0;
            const isTopRank = prize.rank <= 2;

            return (
              <div
                key={prize.id}
                className={`bg-white rounded-2xl p-4 border transition-all ${
                  isTopRank
                    ? 'border-amber-200/90 shadow-xs ring-1 ring-amber-100'
                    : 'border-stone-200/90 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-black tabular-nums ${getRankTextColor(prize.rank)}`}>
                    {prize.rank}등{prize.isSpecialCombo ? ' · 특상' : ''}
                  </span>

                  <span
                    className={`text-xs font-bold tabular-nums ${
                      isSoldOut
                        ? 'text-rose-700'
                        : remaining <= 2
                        ? 'text-amber-700'
                        : 'text-stone-500'
                    }`}
                  >
                    {isSoldOut ? '소진' : `${remaining}개 남음`}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    prize.rank === 1
                      ? 'bg-amber-50 text-amber-700'
                      : prize.rank === 2
                      ? 'bg-rose-50 text-rose-700'
                      : 'bg-emerald-50 text-emerald-800'
                  }`}>
                    {renderPrizeIcon(prize.icon, 'w-4 h-4')}
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate" title={prize.name}>
                    {prize.name}
                  </h4>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-stone-500 tabular-nums">
                    <span>수령 {claimed}</span>
                    <span>정원 {prize.quota}</span>
                  </div>
                  <div className="w-full bg-stone-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isSoldOut ? 'bg-rose-600' : 'bg-emerald-700'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter and Search Toolbar */}
      <div className="bg-white rounded-3xl p-5 border border-stone-200/90 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-emerald-800" />
            <h3 className="text-sm font-bold text-slate-900">
              반별 · 학생별 상세 조회 필터
            </h3>
            <span className="text-xs font-semibold text-stone-500 tabular-nums">
              · 검색결과 {filteredClaims.length}건
            </span>
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilters((prev) => ({ ...prev, searchQuery: e.target.value }))}
              placeholder="학생 이름 / 선생님 / 상품 검색..."
              className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm font-medium focus:outline-hidden focus:bg-white focus:ring-2 focus:ring-emerald-700 transition-all"
            />
            {filters.searchQuery && (
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, searchQuery: '' }))}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700 font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-100">
          
          {/* User Type */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-stone-400">구분</span>
            <div className="inline-flex p-0.5 bg-stone-100 rounded-lg text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, userType: 'all' }))}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.userType === 'all' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                전체
              </button>
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, userType: 'student' }))}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.userType === 'student' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                학생
              </button>
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, userType: 'staff' }))}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  filters.userType === 'staff' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                교직원
              </button>
            </div>
          </div>

          {/* Grade Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-stone-400">학년</span>
            <div className="inline-flex p-0.5 bg-stone-100 rounded-lg text-xs font-semibold">
              <button
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, grade: 'all' }))}
                className={`px-2 py-1 rounded-md transition-colors ${
                  filters.grade === 'all' ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600'
                }`}
              >
                전체
              </button>
              {[1, 2, 3].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, grade: g as 1 | 2 | 3 }))}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    filters.grade === g ? 'bg-white text-emerald-900 shadow-xs' : 'text-stone-600'
                  }`}
                >
                  {g}학년
                </button>
              ))}
            </div>
          </div>

          {/* Class Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-stone-400">반</span>
            <select
              value={filters.classNum}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  classNum: e.target.value === 'all' ? 'all' : Number(e.target.value),
                }))
              }
              className="px-2.5 py-1 bg-stone-100 border border-stone-200 rounded-lg text-xs font-semibold text-stone-700 focus:outline-hidden"
            >
              <option value="all">전체 반 (1~8반)</option>
              {Array.from({ length: 8 }, (_, i) => i + 1).map((c) => (
                <option key={c} value={c}>
                  {c}반
                </option>
              ))}
            </select>
          </div>

          {/* Prize Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-stone-400">상품</span>
            <select
              value={filters.prizeId}
              onChange={(e) => setFilters((prev) => ({ ...prev, prizeId: e.target.value }))}
              className="px-2.5 py-1 bg-stone-100 border border-stone-200 rounded-lg text-xs font-semibold text-stone-700 focus:outline-hidden max-w-[180px] truncate"
            >
              <option value="all">전체 상품</option>
              {PRIZES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.rank}등: {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters */}
          {(filters.userType !== 'all' ||
            filters.grade !== 'all' ||
            filters.classNum !== 'all' ||
            filters.prizeId !== 'all' ||
            filters.searchQuery) && (
            <button
              type="button"
              onClick={() =>
                setFilters({
                  userType: 'all',
                  grade: 'all',
                  classNum: 'all',
                  prizeId: 'all',
                  searchQuery: '',
                })
              }
              className="text-xs text-rose-700 hover:text-rose-900 font-semibold inline-flex items-center gap-1 ml-auto"
            >
              <RotateCcw className="w-3 h-3" />
              <span>필터 초기화</span>
            </button>
          )}

        </div>
      </div>

      {/* Main Records Table */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs overflow-hidden">
        
        <div className="p-4 sm:p-5 border-b border-stone-200/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-800" />
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              수령 등록 명단 리스트
            </h3>
            <span className="text-xs text-stone-400">
              · 최신 등록순 자동 정렬
            </span>
          </div>

          {claims.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (confirm('정말로 모든 수령 기록을 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
                  onClearAllClaims();
                }
              }}
              className="text-xs text-rose-700 hover:text-rose-800 font-semibold px-2 py-1 hover:bg-rose-50 rounded-md transition-colors flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>전체 기록 삭제</span>
            </button>
          )}
        </div>

        {filteredClaims.length === 0 ? (
          <div className="py-16 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 mx-auto flex items-center justify-center">
              <Gift className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700">
                {claims.length === 0 ? '아직 등록된 상품 수령자가 없습니다.' : '일치하는 검색 결과가 없습니다.'}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {claims.length === 0
                  ? '부스(디벗)에서 학생들의 크리스마스 당첨 상품을 등록하면 실시간으로 표시됩니다.'
                  : '필터 조건을 변경하거나 검색어를 초기화해 보세요.'}
              </p>
            </div>
            {claims.length === 0 && (
              <button
                type="button"
                onClick={onGenerateSampleData}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold rounded-xl transition-colors mt-2"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>테스트용 샘플 데이터 10건 채우기</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-50/90 text-stone-500 font-semibold border-b border-stone-200">
                <tr>
                  <th className="py-3 px-4 w-12 text-center">번호</th>
                  <th className="py-3 px-4">등록 시각</th>
                  <th className="py-3 px-4">구분</th>
                  <th className="py-3 px-4">소속 (학년/반 또는 직책)</th>
                  <th className="py-3 px-4">수령자 이름</th>
                  <th className="py-3 px-4">당첨 상품</th>
                  <th className="py-3 px-4 hidden md:table-cell">접수 기기</th>
                  <th className="py-3 px-4 text-center w-16">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredClaims.map((claim, idx) => {
                  const isTopRank = claim.prizeRank <= 2;
                  return (
                    <tr
                      key={claim.id}
                      className={`hover:bg-stone-50/80 transition-colors ${
                        isTopRank ? 'bg-amber-50/30' : ''
                      }`}
                    >
                      <td className="py-3 px-4 text-center text-stone-400 font-mono tabular-nums text-xs">
                        {filteredClaims.length - idx}
                      </td>

                      <td className="py-3 px-4 text-stone-500 whitespace-nowrap text-xs font-mono tabular-nums">
                        {claim.formattedTime}
                      </td>

                      <td className="py-3 px-4">
                        <span
                          className={`text-xs font-bold ${
                            claim.userType === 'student'
                              ? 'text-emerald-800'
                              : 'text-rose-700'
                          }`}
                        >
                          {claim.userType === 'student' ? '학생' : '교직원'}
                        </span>
                      </td>

                      <td className="py-3 px-4 font-semibold text-slate-800 tabular-nums">
                        {claim.userType === 'student'
                          ? `${claim.grade}학년 ${claim.classNum}반`
                          : claim.role || '교직원'}
                      </td>

                      <td className="py-3 px-4 font-bold text-slate-900">
                        {claim.name}
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-black tabular-nums ${getRankTextColor(claim.prizeRank)}`}>
                            {claim.prizeRank}등
                          </span>
                          <span className="text-stone-300" aria-hidden="true">/</span>
                          <span className="font-bold text-slate-900">
                            {claim.prizeName}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-4 hidden md:table-cell text-xs text-stone-400">
                        {claim.deviceLabel}
                      </td>

                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm(`'${claim.name}' 수령자의 기록을 삭제하시겠습니까?`)) {
                              onDeleteClaim(claim.id);
                            }
                          }}
                          title="기록 삭제"
                          className="p-1.5 text-stone-400 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </div>
  );
};
