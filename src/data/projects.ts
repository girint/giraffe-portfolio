export const profile = {
  name: '백기림',
  role: '풀스택 개발자 지망',
  github: 'https://github.com/girint',
  resume: '', // 이력서 PDF 링크
  email: 'bgr1614@naver.com',
}

export const projects = [
  {
    id: 'clone',
    name: '홈페이지 클론',
    capability: '직접 구현하는 힘',
    title: '보이던 화면을, 내 코드로.',
    description:
      '입문 단계에서 AI 없이 직접 코드를 작성해 리디북스 웹툰 페이지를 구현했습니다. 약 2주 동안 HTML, CSS, JavaScript만으로 완성하며 코드가 흘러가는 방식을 스스로 파악했습니다.',
    meta: [
      ['형태', '개인 프로젝트'],
      ['기간', '2025.09.05 ~ 09.19 (약 2주)'],
      ['기술', 'HTML · CSS · JavaScript · 카카오 도서 검색 API'],
    ],
    limit:
      '별점·리뷰 수는 학습용 더미 데이터이고, 모바일 대응은 한 구간(767px 이하)만 구현했습니다. 디자인과 에셋은 원본 사이트를 참고했습니다.',
    repository: 'https://github.com/girint/firsrt_project',
  },
  {
    id: 'backend',
    name: '풋살 경기 예약 사이트',
    capability: '서버와 DB를 설계하는 힘',
    title: '서버와 데이터의 흐름을 설계하다.',
    description:
      '4인 팀 프로젝트에서 백엔드를 전담해 풋살 경기 예약 서비스를 Flask로 구현했습니다. 앱 구조, DB 모델링, 인증, 예약 로직을 맡았습니다.',
    meta: [
      ['형태', '4인 팀 · 백엔드 전담'],
      ['기간', '2025.09.23 ~ 10.01 (9일)'],
      ['기술', 'Flask · SQLAlchemy · Flask-Migrate · SQLite'],
    ],
    limit:
      '신청·취소의 소유자 검증과 중복 신청 방지가 보완 과제입니다. 결제는 가상 충전이며 DB는 SQLite를 사용했습니다.',
    repository: 'https://github.com/FOREVER-4season/team_4',
  },
  {
    id: 'yolo8',
    name: '아동학대 감지 프로젝트',
    capability: 'ai 활용하는 힘',
    title: '데이터를 바로잡고, 다시 학습하다.',
    description:
      '어린이집 영상에서 위험 행동 신호를 탐지해 교사의 확인을 돕는 보조 시스템을 팀으로 개발했습니다. 데이터 수집과 정제, 라벨링 기준 수립부터 학습, 결과 분석 후 데이터 수정까지 진행했습니다.',
    meta: [
      ['형태', '팀 프로젝트'],
      ['담당', '데이터 수집·정제 · 라벨링 · 학습 · 결과 분석'],
      ['기술', 'yolo8 · Python'],
    ],
    limit:
      '목표(개별 90%, 통합 85%)에는 미치지 못했습니다. 이 도구는 학대 여부를 판단하지 않고 교사의 확인을 돕는 신호 탐지 보조 도구입니다.',
    repository: 'https://github.com/girint/Child_Abuse_Sign1',
  },
  {
    id: 'chatbot',
    name: 'AI 챗봇 서비스',
    capability: '연결하고 이끄는 힘',
    title: '기술을 하나의 서비스로.',
    description:
      'OpenAI API로 8가지 분야의 AI 챗봇 서비스를 만들었습니다. 백엔드와 DB 설계, PM을 맡아 프롬프트 설계, 프론트·백엔드 연계 명세서 작성, 팀 코드 점검을 진행했습니다.',
    meta: [
      ['형태', '팀 프로젝트'],
      ['담당', '백엔드 · DB · PM'],
      ['기술', 'Flask · OpenAI API · SQLAlchemy'],
    ],
    limit:
      '대화 저장 연동이 미완성이고, 이전 대화를 포함하지 않는 단발 응답 구조입니다. 챗봇 8개의 중복 코드를 통합하는 것이 개선 과제입니다.',
    repository: 'https://github.com/AI-Chatbot-KingHead/Chatbot_Project',
  },
]

export type ProjectId = (typeof projects)[number]['id']

export type Detail = {
  role: string
  contributions: string[]
  trouble?: { problem: string; solution: string }
  images: { src: string; caption: string }[]
}


export const details: Record<ProjectId, Detail> = {
  clone: {
    role: '개인 프로젝트 · 화면 구현부터 API 연동까지 전부 직접 작성',
    contributions: [
      '슬라이더 5개를 touchbar() 함수 하나로 통합: 이동 단위·여백·노출 개수를 인자로 받는 구조',
      '카카오 도서 검색 API를 async/await로 호출해 표지·제목·저자를 카드에 채우고, 요일 탭별로 콘텐츠 전환',
      '반복되는 카드를 요소별 생성 방식에서 템플릿 + forEach 방식으로 개선',
      '검색창 포커스 시 최근 검색어 패널, 탭 활성화, setInterval 자동 순환 배너 구현',
      '767px 이하 모바일 레이아웃(media.css)과 flex·hover·transition 스타일링을 직접 작성',
    ],
    trouble: {
      problem:
        '반복되는 카드를 요소 하나씩 만들어 붙이는 방식이라 코드가 길고 수정이 어려웠습니다.',
      solution:
        '구조를 템플릿으로 통일하고 forEach로 한 번에 생성하는 방식으로 바꿔 중복을 줄였습니다.',
    },
    images: [],
  },
  backend: {
    role: '4인 팀 · 백엔드 전담 (구조 설계 · DB 모델링 · 인증 · 예약 로직)',
    contributions: [
      '앱 팩토리 패턴과 Blueprint 7개로 도메인(인증·구장·경기·마이페이지·머니)을 분리',
      'SQLAlchemy 모델 6개 설계, UserMatch 중간 테이블로 회원-경기 다대다 관계와 cascade 삭제 구성',
      'Flask-Migrate로 스키마 변경 이력 관리 (마이그레이션 6개)',
      '해시 비밀번호, 세션 로그인, 요청마다 로그인 사용자를 불러오는 before_app_request, login_required, WTForms 서버 검증',
      '날짜별 경기 조회, 정원 대비 신청 인원으로 상태 계산(신청가능·마감임박·신청마감), 신청·취소, 본인만 보는 내 신청 내역',
      'JSON API와 가상 머니 충전 구현',
    ],
    trouble: {
      problem: '팀원과의 협동하는 부분이 어려웠습니다',
      solution:
        '각 역할에 맡는 분배를 적절히 정하고 api 명세서를 제안했습니다',
    },
    images: [],
  },
  yolo8: {
    role: '팀 프로젝트 · 데이터 수집부터 라벨링 기준 수립, 학습, 결과 분석까지',
    contributions: [
      '학습용 데이터를 직접 수집하고 정제',
      '라벨링 기준을 세우고 직접 라벨링: 클래스를 16개에서 11개로 줄이고 각 행동의 정의를 명확히 정리',
      'yolo8 모델 개별 학습과 통합 학습, 재학습 반복',
      '통합 모델 성능 하락(75% → 71%) 원인 분석: 클래스 불균형, 예측 충돌, NMS 미흡',
    ],
    trouble: {
      problem:
        '16개 클래스를 동시에 학습하자 mAP50이 20%에 그쳤습니다. 클래스당 데이터가 50~200개 수준이었고 라벨링 기준도 일정하지 않았습니다.',
      solution:
        '모호한 클래스를 정리해 11개로 줄이고 라벨링 기준을 다시 세운 뒤 개별 학습해 mAP50을 75%까지 올렸습니다.',
    },
    images: [],
  },
  chatbot: {
    role: '팀 프로젝트 · 백엔드 · DB 설계 · PM',
    contributions: [
      'Flask Blueprint로 회원·공지·마이페이지·챗봇 8개 API 구성',
      '분야별 시스템 프롬프트 설계: 페르소나, 어조, 단계형 답변 구조',
      'OpenAI API 연동: 질문 응답, 분야 소개, 최근 상담 5건 요약 리포트',
      'SQLAlchemy 모델 10개 설계, Flask-Migrate 관리, 기본 챗봇 8개 시드 스크립트 작성',
      'PM: 역할 분담, 팀원 코드 점검, 프론트·백엔드 연계용 명세서 작성·배부',
    ],
    images: [],
  },
}
