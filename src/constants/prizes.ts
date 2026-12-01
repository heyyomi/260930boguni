import { PrizeConfig } from '../types';

export const PRIZES: PrizeConfig[] = [
  {
    id: 'prize_1_study_timer',
    rank: 1,
    name: '스터디 타이머',
    quota: 3,
    icon: 'Timer',
    badgeColor: 'amber',
    tagline: '집중력 업! 1등 행운의 타이머',
    description: '효율적인 시간 관리와 자기주도 학습을 돕는 스터디 타이머입니다.',
    isSpecialCombo: true,
  },
  {
    id: 'prize_2_sleep_mask',
    rank: 2,
    name: '수면안대',
    quota: 5,
    icon: 'Moon',
    badgeColor: 'rose',
    tagline: '꿀잠을 부르는 포근한 휴식템',
    description: '눈의 피로를 덜어주고 건강한 숙면을 돕는 부드러운 수면안대입니다.',
  },
  {
    id: 'prize_3_ice_cream',
    rank: 3,
    name: '아이스크림',
    quota: 6,
    icon: 'IceCreamCone',
    badgeColor: 'violet',
    tagline: '달콤시원! 기분 좋은 아이스크림',
    description: '퀴즈 참여의 즐거움을 더해 주는 달콤하고 시원한 아이스크림입니다.',
  },
  {
    id: 'prize_4_protein_chip',
    rank: 4,
    name: '단백질칩',
    quota: 24,
    icon: 'Cookie',
    badgeColor: 'orange',
    tagline: '바삭하고 건강한 고단백 간식',
    description: '맛과 영양을 한 번에 챙길 수 있는 바삭한 단백질칩입니다.',
  },
  {
    id: 'prize_5_energy_bar',
    rank: 5,
    name: '에너지바',
    quota: 31,
    icon: 'Zap',
    badgeColor: 'indigo',
    tagline: '든든하게 활력 충전 에너지바',
    description: '수업과 활동 중 간편하게 에너지를 채워주는 영양 에너지바입니다.',
  },
  {
    id: 'prize_6_hand_cream',
    rank: 6,
    name: '핸드크림',
    quota: 34,
    icon: 'Droplets',
    badgeColor: 'teal',
    tagline: '손 씻기 후 촉촉한 보습 케어',
    description: '건조한 11월 환절기 손을 부드럽게 지켜주는 핸드크림입니다.',
  },
  {
    id: 'prize_7_lipbalm',
    rank: 7,
    name: '립밤',
    quota: 40,
    icon: 'Heart',
    badgeColor: 'pink',
    tagline: '촉촉한 입술 보습 필수템',
    description: '찬 바람에 트기 쉬운 입술을 촉촉하게 보호하는 보습 립밤입니다.',
  },
  {
    id: 'prize_8_vitamin_juice',
    rank: 8,
    name: '비타민주스',
    quota: 60,
    icon: 'CupSoda',
    badgeColor: 'sky',
    tagline: '상큼하게 채우는 하루 비타민',
    description: '건강한 하루를 위한 상큼하고 맛있는 비타민주스입니다.',
  },
];

export const TOTAL_PRIZES_QUOTA = PRIZES.reduce((sum, p) => sum + p.quota, 0); // 203

export const DEFAULT_TEACHER_PASSWORD = '43234323';
export const DEFAULT_GAS_WEB_APP_URL: string = 'https://script.google.com/macros/s/AKfycbxk21soKJwtI0GdnLpvSo0qiqWcTlGwGpgoQdIOXBfIhTSpGLypl7h_WydOlTFL7aUsgw/exec';
export const STORAGE_KEYS = {
  CLAIMS: 'health_quiz_nov_claims_v1',
  GAS_CONFIG: 'health_quiz_nov_gas_config_v1',
  DEVICE_LABEL: 'health_quiz_nov_device_label_v1',
  TEACHER_AUTH: 'health_quiz_nov_teacher_auth_v1',
};
