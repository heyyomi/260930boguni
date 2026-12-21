import React from 'react';
import { 
  TreePine, 
  Monitor, 
  Tablet, 
  Settings, 
  Lock, 
  Cloud, 
  CloudOff, 
  RefreshCw,
  QrCode
} from 'lucide-react';
import { GoogleSheetsConfig } from '../types';

interface HeaderProps {
  currentMode: 'student' | 'teacher';
  onSwitchMode: (mode: 'student' | 'teacher') => void;
  isTeacherAuthenticated: boolean;
  onOpenTeacherAuth: () => void;
  onOpenGasSettings: () => void;
  onOpenQrModal: () => void;
  gasConfig: GoogleSheetsConfig;
  isSyncing: boolean;
  onManualSync: () => void;
  deviceLabel: string;
  onSelectDeviceLabel: (label: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onSwitchMode,
  isTeacherAuthenticated,
  onOpenTeacherAuth,
  onOpenGasSettings,
  onOpenQrModal,
  gasConfig,
  isSyncing,
  onManualSync,
  deviceLabel,
  onSelectDeviceLabel,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/90 shadow-xs">
      {/* Subtle Christmas Ribbon Accent Line */}
      <div className="h-1 w-full bg-linear-to-r from-rose-700 via-amber-400 to-emerald-800" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16">
          
          {/* Brand & Title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-800 to-emerald-950 flex items-center justify-center text-amber-300 shadow-xs ring-2 ring-rose-100 shrink-0">
              <TreePine className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight truncate">
                12월 보건교육 퀴즈 상품 관리
              </h1>
              <p className="text-xs text-stone-500 hidden sm:flex items-center gap-1.5">
                <span className="font-semibold text-rose-700">크리스마스 에디션</span>
                <span aria-hidden="true">·</span>
                <span>
                  {currentMode === 'student' ? '디벗 실시간 퀴즈 상품 접수 데스크' : '교실 메인 전자칠판 실시간 대시보드'}
                </span>
              </p>
            </div>
          </div>

          {/* Mode Switcher & Utility Actions */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Mode Switcher Tabs */}
            <div className="inline-flex items-center p-1 bg-stone-100 rounded-xl border border-stone-200/80 text-xs font-medium">
              <button
                type="button"
                onClick={() => onSwitchMode('student')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-all ${
                  currentMode === 'student'
                    ? 'bg-white text-emerald-900 font-semibold shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Tablet className="w-3.5 h-3.5 text-rose-700" />
                <span>부스 접수 (디벗)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (isTeacherAuthenticated) {
                    onSwitchMode('teacher');
                  } else {
                    onOpenTeacherAuth();
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0 transition-all ${
                  currentMode === 'teacher'
                    ? 'bg-white text-emerald-900 font-semibold shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5 text-emerald-800" />
                <span>전자칠판 (교사용)</span>
                {!isTeacherAuthenticated && <Lock className="w-3 h-3 text-stone-400 ml-0.5" />}
              </button>
            </div>

            {/* D-but Booth Device Selector (visible when in student mode) */}
            {currentMode === 'student' && (
              <div className="hidden md:flex items-center gap-1 p-0.5 bg-stone-100 rounded-lg text-xs">
                <button
                  type="button"
                  onClick={() => onSelectDeviceLabel('디벗 1호기')}
                  className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    deviceLabel === '디벗 1호기'
                      ? 'bg-emerald-800 text-white font-medium shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  1호기
                </button>
                <button
                  type="button"
                  onClick={() => onSelectDeviceLabel('디벗 2호기')}
                  className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 transition-colors ${
                    deviceLabel === '디벗 2호기'
                      ? 'bg-emerald-800 text-white font-medium shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  2호기
                </button>
              </div>
            )}

            {/* Google Sheets Sync Action */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onOpenGasSettings}
                title={gasConfig.isConnected ? '구글 시트 실시간 연동 중 (설정 열기)' : '로컬 모드 (구글 시트 연동하기)'}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap shrink-0 transition-colors ${
                  gasConfig.isConnected
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-stone-100 text-stone-600 border-stone-200 hover:bg-stone-200'
                }`}
              >
                {gasConfig.isConnected ? (
                  <>
                    <Cloud className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="hidden sm:inline">구글 시트 연동됨</span>
                    <span className="sm:hidden">시트</span>
                  </>
                ) : (
                  <>
                    <CloudOff className="w-3.5 h-3.5 text-stone-500" />
                    <span className="hidden sm:inline">시트 연동</span>
                    <span className="sm:hidden">연동</span>
                  </>
                )}
              </button>

              {/* Manual Sync Icon */}
              <button
                type="button"
                onClick={onManualSync}
                disabled={isSyncing}
                title="데이터 새로고침"
                className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-lg transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin text-emerald-800' : ''}`} />
              </button>

              {/* QR Code Share Button */}
              <button
                type="button"
                onClick={onOpenQrModal}
                title="웹앱 공유 QR 코드 열기"
                className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200/80 rounded-lg whitespace-nowrap shrink-0 transition-colors"
              >
                <QrCode className="w-3.5 h-3.5 text-rose-700" />
                <span className="hidden sm:inline">QR 공유</span>
              </button>

              {/* Settings / Discreet Teacher Unlock icon */}
              <button
                type="button"
                onClick={isTeacherAuthenticated ? onOpenGasSettings : onOpenTeacherAuth}
                title={isTeacherAuthenticated ? '환경 설정' : '교사용 관리자 인증'}
                className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-lg transition-colors"
                aria-label="관리자 메뉴"
              >
                {isTeacherAuthenticated ? (
                  <Settings className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4 opacity-70 hover:opacity-100" />
                )}
              </button>
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
