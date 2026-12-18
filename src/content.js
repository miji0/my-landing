const content = {
  meta: {
    title: '카공스팟 | 오늘 작업할 카페 찾기',
  },
  brand: '카공스팟',
  accessibility: {
    mainNavigation: '주요 메뉴',
    scrollToProblem: '불편함 섹션으로 이동',
  },
  navigation: [
    { label: '불편함', href: '#problem' },
    { label: '서비스', href: '#features' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  hero: {
    eyebrow: '공부와 작업을 위한 카페 탐색 서비스',
    title: ['카공할 곳,', '어디?'],
    description: '지역만 입력하면, 딱 맞는 카페를 한눈에.',
    secondaryAction: '이용 방법',
    previewLabel: '카공스팟 미리보기',
    previewTitle: '카페를 고를 때,',
    previewSubtitle: '필요한 정보만 쏙쏙',
    previewLocation: '내가 찾는 동네',
    previewStatus: '정보를 한눈에',
    previewCafe: '작업하기 좋은 공간',
    previewCafeDetail: '후기와 카공 정보를 모아 보여드려요',
    previewTags: ['콘센트', '와이파이', '좌석', '소음'],
    previewNote: '원하는 지역의 카페 정보를 확인해보세요',
  },
  problem: {
    eyebrow: 'WHY 카공스팟',
    title: '카공할 카페, 찾는 데 시간이 너무 오래 걸리니까',
    description:
      '여러 후기를 찾아 읽고 비교하지 않아도, 작업에 필요한 정보를 한눈에 확인할 수 있도록 준비하고 있어요.',
    cards: [
      {
        number: '01',
        icon: 'clock',
        title: '정보가 오래됐을까 걱정돼요',
        description: '방문 전에 확인한 정보가 지금도 맞는지 알기 어려워요.',
      },
      {
        number: '02',
        icon: 'search',
        title: '후기를 하나씩 읽어야 해요',
        description: '카공에 필요한 내용을 찾으려면 여러 후기를 살펴봐야 해요.',
      },
      {
        number: '03',
        icon: 'chair',
        title: '작업 환경을 알기 어려워요',
        description: '콘센트, 와이파이, 좌석, 소음 수준을 미리 파악하기 어려워요.',
      },
    ],
  },
  features: {
    eyebrow: 'WHAT WE DO',
    title: '카공에 필요한 정보만 모아, 나에게 맞는 카페를',
    description:
      '원하는 지역을 바탕으로 카페를 추천하고, 실제 방문 후기와 카공 필수 정보를 보기 쉽게 정리해요.',
    cards: [
      {
        icon: 'pin',
        title: '위치 기반 추천',
        description: '원하는 지역의 카공 장소를 찾아볼 수 있어요.',
      },
      {
        icon: 'sparkle',
        title: '최신 후기 분석',
        description: '최근 방문 후기를 분석해 카페 선택에 도움을 줘요.',
      },
      {
        icon: 'wifi',
        title: '카공 필수 정보',
        description: '콘센트, 와이파이, 좌석, 소음 수준을 확인할 수 있어요.',
      },
      {
        icon: 'refresh',
        title: '정보 출처와 최신성 표시',
        description: '정보가 어디에서 왔고 얼마나 최신인지 확인할 수 있어요.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    title: '원하는 지역만 입력하면 시작돼요',
    description: '복잡하게 검색하지 말고, 필요한 정보를 순서대로 확인해보세요.',
    steps: [
      {
        number: '01',
        icon: 'pin',
        title: '지역 입력하기',
        description: '카공하고 싶은 동네를 입력해요.',
      },
      {
        number: '02',
        icon: 'sparkle',
        title: '추천 확인하기',
        description: 'AI가 후기와 정보를 분석해 추천 장소를 보여줘요.',
      },
      {
        number: '03',
        icon: 'check',
        title: '정보 비교하기',
        description: '카공에 필요한 정보를 확인하고 마음에 드는 곳을 골라요.',
      },
    ],
    closingNote: '나에게 꼭 맞는 카공 스팟, 카공스팟에서 찾아보세요.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    description: '카공스팟에 대해 궁금한 점을 확인해보세요.',
    items: [
      {
        question: '카공스팟은 어떤 서비스인가요?',
        answer:
          '원하는 지역의 카페 후기와 카공에 필요한 정보를 모아, 나에게 맞는 장소를 찾도록 도와주는 서비스예요.',
      },
      {
        question: '어떤 정보를 확인할 수 있나요?',
        answer:
          '콘센트, 와이파이, 좌석, 소음 수준 등 카페에서 공부하거나 작업할 때 필요한 정보를 확인할 수 있어요.',
      },
      {
        question: '카페 추천은 어떻게 이루어지나요?',
        answer:
          '입력한 지역을 바탕으로 방문 후기와 카공 정보를 분석해 추천 장소를 보여드릴 예정이에요.',
      },
    ],
  },
  waitlist: {
    cta: '대기자 명단에 등록하기',
    eyebrow: 'BE THE FIRST',
    title: '카공스팟 소식을 가장 먼저 만나보세요',
    description: '이메일을 등록하고 카공스팟의 시작을 기다려주세요.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'name@example.com',
    button: '등록하기',
    error: '이메일 주소 형식을 확인해주세요.',
    done: '대기자로 등록했어요. 이 브라우저에 이메일이 저장됐어요.',
    storageError: '브라우저 저장소를 사용할 수 없어 등록하지 못했어요.',
    countLabel: '이 브라우저에서 등록된 대기자:',
    countSuffix: '명',
  },
  footer: {
    tagline: '오늘의 작업을 더 좋은 공간에서.',
    copyright: '© 2026 카공스팟. All rights reserved.',
  },
}

export default content
