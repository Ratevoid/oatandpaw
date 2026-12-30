// OAT & PAW (오트앤포) V2 Verified Tier-1 Product Catalog — Bichon & Westie Edition (+ Corgi XL on V2-03 & V2-04)
// 100% pure natural Korean customer copy + exact factory flat-lay cm & Weihai customs metadata.
// Zero Chinese characters in served JS.

export const ALL_KR_SIZES = ['S', 'SM', 'M', 'L', 'XL'];

export const SIZE_TABLE = [
  {
    code: 'S',
    label: 'S',
    chestMin: 31,
    chestMax: 34,
    backMin: 20,
    backMax: 23,
    weightRange: '1.5 – 2.5 kg',
    breeds: '미니 포메라니안 · 초소형 토이푸들',
    note: '가슴둘레 31–34cm · 아담한 초소형견 맞춤 핏',
  },
  {
    code: 'SM',
    label: 'SM',
    badge: '황금 핏',
    chestMin: 35,
    chestMax: 38,
    backMin: 24,
    backMax: 26,
    weightRange: '2.5 – 3.8 kg',
    breeds: '미니 비숑 · 토이푸들 · 포메라니안',
    note: '가슴둘레 35–38cm · S는 작고 M은 큰 한국 소형견 황금 핏',
  },
  {
    code: 'M',
    label: 'M',
    badge: '비숑 주력',
    chestMin: 39,
    chestMax: 43,
    backMin: 27,
    backMax: 30,
    weightRange: '3.8 – 5.5 kg',
    breeds: '비숑 프리제 · 미니어처 푸들',
    note: '가슴둘레 39–43cm · 모량이 풍성한 비숑 프리제 주력 핏',
  },
  {
    code: 'L',
    label: 'L',
    badge: '웨스티 주력',
    chestMin: 44,
    chestMax: 49,
    backMin: 31,
    backMax: 34,
    weightRange: '5.5 – 8.0 kg',
    breeds: '웨스티 · 튼튼 비숑 · 시츄',
    note: '가슴둘레 44–49cm · 흉통이 탄탄한 웨스티·비숑 여유 핏',
  },
  {
    code: 'XL',
    label: 'XL',
    badge: '코기 XL',
    chestMin: 50,
    chestMax: 56,
    backMin: 35,
    backMax: 42,
    weightRange: '8.0 – 11.5 kg',
    breeds: '웰시코기 · 대형 웨스티 · 프렌치불독',
    note: '가슴둘레 50–56cm · V2-03 니트(58cm) · V2-04 윈드브레이커(57cm) 전용',
  },
];

export const BREED_PRESETS = [
  {
    id: 'bichon',
    label: '비숑 4~6.5kg → M/L',
    shortLabel: '비숑 프리제',
    chestCm: 40,
    backCm: 29,
    isFluffy: true,
    note: '비숑 주력 M (튼튼 비숑은 L 추천)',
  },
  {
    id: 'westie',
    label: '웨스티 6~8.5kg → L/XL',
    shortLabel: '웨스티',
    chestCm: 46,
    backCm: 34,
    isFluffy: true,
    note: '웨스티 주력 L (흉통 넓은 아이는 V2-03/04 XL 추천)',
  },
  {
    id: 'corgi',
    label: '웰시코기 8.5~11.5kg → XL (V2-03/04)',
    shortLabel: '웰시코기',
    chestCm: 52,
    backCm: 38,
    isFluffy: false,
    note: '코기 XL 맞춤 · V2-03(58cm) & V2-04(57cm) 착용 가능',
  },
  {
    id: 'poodle',
    label: '토이푸들·포메 2.5~3.8kg → SM',
    shortLabel: '토이푸들·포메',
    chestCm: 35,
    backCm: 24,
    isFluffy: true,
    note: '한국 소형견 SM 황금 핏 · 전 4종 착용 가능',
  },
];

export const PRODUCTS = [
  {
    id: 'espresso-cargo',
    slot: 'V2-01',
    sku: 'OP-2701-V2',
    internalSku: 'OP-2701-V2',
    name: '에스프레소 카고 하네스 베스트',
    shortName: '에스프레소 카고 베스트',
    subtitle: '폴리에스터 무광 카고 · 등판 듀얼 D링 4포켓 단품 베스트 (이너 미포함)',
    badge: 'BEST',
    badgeSub: '비숑 메인 · 160g · 이너 미포함',
    price: 29900,
    compareAt: 38000,
    weightG: 160,
    weightLabel: '160g',
    weightInfo: '실측 약 160g · 탄탄한 무광 카고 아우터',
    honestNotice: '※ 에스프레소 베스트 단품 상품입니다 (이너 티셔츠 미포함). 최대 의류 가슴둘레 50cm로 XL 사이즈는 미출시입니다.',
    options: [
      {
        id: 'espresso-vest',
        label: '에스프레소 브라운 (베스트 단품 · 이너 미포함)',
        factoryColor: 'Espresso Brown Vest (No Undershirt)',
        swatch: '#4A3327',
        imageIdx: 0,
      },
    ],
    sizes: ['S', 'SM', 'M', 'L'],
    factorySizeChartCm: [
      { factorySize: 'XS', chestCm: 30, backCm: 20, weightKg: '1.0-1.5' },
      { factorySize: 'S', chestCm: 35, backCm: 25, weightKg: '2.0-2.5' },
      { factorySize: 'M', chestCm: 40, backCm: 30, weightKg: '3.0-3.5' },
      { factorySize: 'L', chestCm: 45, backCm: 35, weightKg: '4.0-5.0' },
      { factorySize: 'XL', chestCm: 50, backCm: 40, weightKg: '5.5-7.0' },
    ],
    krToFactoryMap: {
      S: 'S',
      SM: 'M',
      M: 'L',
      L: 'XL',
      XL: null,
    },
    unavailableReason: {
      XL: 'XL 미출시 · 최대 50cm',
    },
    images: [
      {
        src: './assets/v2-01-espresso-cargo-main.jpg',
        alt: '에스프레소 카고 하네스 베스트 비숑 프리제 착용 룩북',
        caption: '성수동 비숑 프리제 착용 컷 (베스트 단품)',
        fit: 'cover',
      },
      {
        src: './assets/v2-01-espresso-cargo-detail.jpg',
        alt: '에스프레소 카고 하네스 베스트 등판 듀얼 D링과 4포켓 플랫레이 실물',
        caption: '실물 플랫레이 · 듀얼 D링 & 백 지퍼 & 4포켓',
        fit: 'cover',
      },
    ],
    highlights: [
      '은은한 무광 마이야르 텍스처의 폴리에스터 무광 카고 원단으로 가볍고 형태가 탄탄합니다',
      '등판 풀 지퍼와 이중 보강 듀얼 메탈 D링 설계로 하네스 없이 리드줄을 바로 연결합니다',
      '입체 4카고 포켓 디테일과 넓은 암홀 패턴으로 풍성한 비숑 모량에도 끼임 없이 편안합니다',
      '베스트 단품 구성(이너 미포함)으로 봄철 단독 착용 또는 70g 골지 니트와 레이어드에 최적화',
    ],
    fabric: '폴리에스터 무광 카고 원단 · 이중 보강 웨빙 듀얼 메탈 D링 · 백 지퍼',
    // Merchant fulfillment & customs metadata (Weihai CSV & ?admin=1 only)
    factoryOfferId: '922584825440',
    supplierUrl: 'https://detail.1688.com/offer/922584825440.html',
    supplierCostCny: 20.0,
    hsCode: '4201.00.9090',
    englishCustomsName: 'Polyester Dog Harness Utility Cargo Vest',
  },
  {
    id: 'washed-denim',
    slot: 'V2-02',
    sku: 'OP-2702-V2',
    internalSku: 'OP-2702-V2',
    name: '워시드 데님 D링 하네스 베스트',
    shortName: '워시드 데님 베스트',
    subtitle: '워시드 코튼 데님 · 앞 스냅 3초 착탈 & 일체형 용접 메탈 D링',
    badge: 'HERO',
    badgeSub: '웨스티 메인 · 120g · 앞스냅 3초',
    price: 28900,
    compareAt: 36000,
    weightG: 120,
    weightLabel: '120g',
    weightInfo: '실측 약 120g · 데일리 워시드 데님',
    honestNotice: '※ 신축성이 적은 정통 데님 소재로 아이 가슴둘레 대비 2~3cm 여유 있는 실측 단면으로 매핑됩니다. 최대 50cm로 XL는 미출시입니다.',
    options: [
      {
        id: 'indigo-dring',
        label: '워시드 인디고 블루 (D링)',
        factoryColor: 'Indigo Blue (With D-Ring)',
        swatch: '#4F7294',
        imageIdx: 0,
      },
      {
        id: 'charcoal-dring',
        label: '워시드 차콜 블랙 (D링)',
        factoryColor: 'Charcoal Black (With D-Ring)',
        swatch: '#3B3E44',
        imageIdx: 2,
      },
    ],
    sizes: ['S', 'SM', 'M', 'L'],
    factorySizeChartCm: [
      { factorySize: 'XS', chestCm: 28, backCm: 18, weightKg: '1.0-1.5' },
      { factorySize: 'S', chestCm: 32, backCm: 20, weightKg: '2.0-2.5' },
      { factorySize: 'M', chestCm: 36, backCm: 23, weightKg: '3.0-4.0' },
      { factorySize: 'L', chestCm: 41, backCm: 27, weightKg: '4.0-5.0' },
      { factorySize: 'XL', chestCm: 45, backCm: 31, weightKg: '5.0-5.5' },
      { factorySize: 'XXL', chestCm: 50, backCm: 35, weightKg: '6.0-7.0' },
    ],
    krToFactoryMap: {
      S: 'M',
      SM: 'L',
      M: 'XL',
      L: 'XXL',
      XL: null,
    },
    unavailableReason: {
      XL: 'XL 미출시 · 최대 50cm',
    },
    images: [
      {
        src: './assets/v2-02-washed-denim-main.jpg',
        alt: '워시드 데님 D링 하네스 베스트 웨스티 성수동 착용 룩북',
        caption: '성수동 브릭 스트릿 웨스티 착용 컷 (인디고 블루)',
        fit: 'cover',
      },
      {
        src: './assets/v2-02-washed-denim-detail.jpg',
        alt: '워시드 인디고 데님 등판 이중 스티치 및 용접 메탈 D링 실물',
        caption: '실물 디테일 · 인디고 블루 & 일체형 용접 D링',
        fit: 'contain',
      },
      {
        src: './assets/v2-02-washed-denim-charcoal.jpg',
        alt: '워시드 차콜 블랙 데님 등판 용접 메탈 D링 실물',
        caption: '실물 디테일 · 차콜 블랙 & 화이트 스티치',
        fit: 'contain',
      },
    ],
    highlights: [
      '부드럽게 워싱 가공한 워시드 코튼 데님으로 웨스티·비숑의 활발한 산책에도 통기성이 우수합니다',
      '앞가슴 3구 스냅 버튼 구조로 머리 위로 씌우지 않고 3초 만에 스트레스 없이 착탈합니다',
      '등판 이중 스티치 보강 스트랩과 솔리드 용접 메탈 D링으로 산책 시 당김을 안정적으로 지지합니다',
      '외부 노출 브랜드 로고가 없는 미니멀 성수동 실루엣 · 인디고 블루 / 차콜 블랙 2컬러 선택 가능',
    ],
    fabric: '워시드 코튼 데님 · 이중 스티치 보강 웨빙 & 일체형 용접 메탈 D링 · 앞 스냅 3구',
    factoryOfferId: '707149805251',
    supplierUrl: 'https://detail.1688.com/offer/707149805251.html',
    supplierCostCny: 21.0,
    hsCode: '4201.00.9090',
    englishCustomsName: 'Washed Cotton Denim Dog Harness Vest',
  },
  {
    id: 'pinstripe-knit',
    slot: 'V2-03',
    sku: 'OP-2703-V2',
    internalSku: 'OP-2703-V2',
    name: '차콜 핀스트라이프 골지 니트 베스트',
    shortName: '70g 핀스트라이프 니트',
    subtitle: '70g 초경량 면 혼방 골지 니트 · 2벌 무료배송 베스트 조합 · 전 사이즈(S~XL 58cm)',
    badge: '70g 초경량',
    badgeSub: '2벌 무료배송 짝꿍 · XL 58cm',
    price: 24900,
    compareAt: 31000,
    weightG: 70,
    weightLabel: '70g 초경량',
    weightInfo: '실측 초경량 70g · 2벌 합배송 무료배송 추천',
    honestNotice: '★ 70g 초경량 베스트! V2-01 또는 V2-02 하네스 베스트와 2벌 함께 담으면 ₩50,000 이상 무료배송 조건이 바로 충족됩니다 (S~XL 전 5사이즈 · 코기 XL 58cm 지원).',
    isBundleCompanion: true,
    options: [
      {
        id: 'charcoal-pinstripe',
        label: '차콜 블랙 핀스트라이프 (크림 립 바인딩)',
        factoryColor: 'Charcoal Black Pinstripe',
        swatch: '#2B2C30',
        imageIdx: 0,
      },
    ],
    sizes: ['S', 'SM', 'M', 'L', 'XL'],
    factorySizeChartCm: [
      { factorySize: 'XS', chestCm: 33, backCm: 24, neckCm: 24, weightKg: '1.0-1.5' },
      { factorySize: 'S', chestCm: 38, backCm: 26, neckCm: 27, weightKg: '2.0-3.5' },
      { factorySize: 'M', chestCm: 43, backCm: 28, neckCm: 30, weightKg: '4.0-5.5' },
      { factorySize: 'L', chestCm: 48, backCm: 30, neckCm: 33, weightKg: '6.0-7.0' },
      { factorySize: 'XL', chestCm: 58, backCm: 35, neckCm: 42, weightKg: '8.0-11.5' },
    ],
    krToFactoryMap: {
      S: 'XS',
      SM: 'S',
      M: 'M',
      L: 'L',
      XL: 'XL',
    },
    unavailableReason: {},
    images: [
      {
        src: './assets/v2-03-pinstripe-knit-main.jpg',
        alt: '차콜 핀스트라이프 골지 니트 베스트 비숑 프리제 카페 착용 룩북',
        caption: '성수동 애견동반 카페 비숑 착용 컷',
        fit: 'cover',
      },
      {
        src: './assets/v2-03-pinstripe-knit-detail.jpg',
        alt: '차콜 핀스트라이프 골지 니트 앞가슴 2버튼 및 크림 립 바인딩 디테일',
        caption: '실물 디테일 · 앞가슴 레진 버튼 & 크림 시보리 암홀',
        fit: 'cover',
      },
    ],
    highlights: [
      '단 70g의 초경량 면 혼방 골지 니트로 실내 카페·홈웨어·하네스 이너까지 사계절 활용도가 높습니다',
      '탄력 좋은 크림 립 바인딩 암홀과 앞가슴 레진 2버튼 포인트로 겨드랑이 털 눌림을 줄였습니다',
      '하네스 베스트(V2-01/V2-02)와 함께 2벌 조합 시 ₩50,000 이상 무료배송을 가장 가볍게 채우는 베스트 짝꿍',
      'S(33cm)부터 코기·대형 웨스티용 XL(58cm)까지 5단계 전 사이즈가 빠짐없이 준비되어 있습니다',
    ],
    fabric: '면 혼방 고탄력 골지 니트 · 크림 립 바인딩 · 앞가슴 레진 버튼 2구',
    factoryOfferId: '887817973316',
    supplierUrl: 'https://detail.1688.com/offer/887817973316.html',
    supplierCostCny: 11.87,
    hsCode: '4201.00.9090',
    englishCustomsName: 'Cotton-Blend Knitted Dog Striped Vest',
  },
  {
    id: 'yellow-windbreaker',
    slot: 'V2-04',
    sku: 'OP-2704-V2',
    internalSku: 'OP-2704-V2',
    name: '프렌치 마리니에르 발수 윈드브레이커',
    shortName: '마리니에르 윈드브레이커',
    subtitle: '발수 폴리에스터 + 코튼 스트라이프 안감 · 웨스티·웰시코기 XL(57cm) 지원',
    badge: 'WATERPROOF',
    badgeSub: '웨스티·코기 XL · 300g · SM~XL',
    price: 34900,
    compareAt: 44000,
    weightG: 300,
    weightLabel: '300g',
    weightInfo: '실측 약 300g · 발수 방풍 아우터 자켓',
    honestNotice: '※ SM(가슴 41cm) ~ XL(가슴 57cm) 4사이즈로 제작되며 초소형 S는 미출시입니다. 웨스티·비숑·웰시코기 XL 체형에 여유롭게 맞습니다.',
    options: [
      {
        id: 'butter-yellow',
        label: '버터 옐로우 × 프렌치 스트라이프 안감',
        factoryColor: 'Warm Yellow (Mariniere Stripe Lining)',
        swatch: '#EFC22E',
        imageIdx: 0,
      },
    ],
    sizes: ['SM', 'M', 'L', 'XL'],
    factorySizeChartCm: [
      { factorySize: 'S', chestCm: 41, backCm: 26, neckCm: 29, weightKg: '2.5-4.0' },
      { factorySize: 'M', chestCm: 47, backCm: 30, neckCm: 34, weightKg: '4.0-6.0' },
      { factorySize: 'L', chestCm: 52, backCm: 35, neckCm: 38, weightKg: '6.0-8.5' },
      { factorySize: 'XL', chestCm: 57, backCm: 41, neckCm: 42, weightKg: '8.5-11.5' },
    ],
    krToFactoryMap: {
      S: null,
      SM: 'S',
      M: 'M',
      L: 'L',
      XL: 'XL',
    },
    unavailableReason: {
      S: 'S 미출시 · SM~XL',
    },
    images: [
      {
        src: './assets/v2-04-yellow-windbreaker-main.jpg',
        alt: '프렌치 마리니에르 발수 윈드브레이커 웨스티 성수동 거리 착용 룩북',
        caption: '성수동 스트릿 웨스티 착용 컷 (마리니에르 롤업 소매)',
        fit: 'cover',
      },
      {
        src: './assets/v2-04-yellow-windbreaker-detail.jpg',
        alt: '프렌치 마리니에르 발수 윈드브레이커 스트라이프 안감 및 털 끼임 방지 지퍼 클로즈업',
        caption: '실물 플랫레이 · 코튼 스트라이프 안감 & 털 끼임 방지 지퍼',
        fit: 'contain',
      },
    ],
    highlights: [
      '봄비와 꽃샘바람을 막아주는 발수 폴리에스터 겉감에 피부에 닿는 코튼 마리니에르 스트라이프 안감 배색',
      '내부 털 끼임 방지 지퍼 가드 플랩으로 비숑·웨스티의 풍성한 가슴 털 끼임을 세심하게 차단합니다',
      '후드 스트링과 롤업 커프스 실루엣으로 비 오는 날 산책도 성수동 화보처럼 완성됩니다',
      '의류 가슴둘레 41cm(SM)부터 57cm(XL)까지 넉넉한 흉통 패턴으로 웨스티·웰시코기 XL까지 완벽 대응',
    ],
    fabric: '발수 폴리에스터 겉감 · 코튼 블랙&화이트 스트라이프 안감 · 털 끼임 방지 지퍼 & 스냅',
    factoryOfferId: '652955475634',
    supplierUrl: 'https://detail.1688.com/offer/652955475634.html',
    supplierCostCny: 30.6,
    hsCode: '4201.00.9090',
    englishCustomsName: 'Waterproof Polyester Dog Windbreaker Jacket',
  },
];

export function getProductFactorySpec(product, krSize) {
  if (!product || !krSize) return null;
  const factorySize = product.krToFactoryMap?.[krSize] ?? null;
  if (!factorySize) {
    return {
      krSize,
      available: false,
      factorySize: null,
      chestCm: null,
      backCm: null,
      neckCm: null,
      reason: product.unavailableReason?.[krSize] || `${krSize} 미출시`,
    };
  }
  const row = product.factorySizeChartCm?.find((r) => r.factorySize === factorySize);
  return {
    krSize,
    available: true,
    factorySize,
    chestCm: row?.chestCm ?? null,
    backCm: row?.backCm ?? null,
    neckCm: row?.neckCm ?? null,
    weightKg: row?.weightKg ?? '',
    reason: '',
  };
}

export function isSizeAvailableForProduct(product, krSize) {
  return Boolean(product?.krToFactoryMap?.[krSize]);
}

export function getDefaultAvailableSize(product, preferredSize) {
  if (preferredSize && isSizeAvailableForProduct(product, preferredSize)) {
    return preferredSize;
  }
  const fallbackOrder = ['M', 'L', 'SM', 'S', 'XL'];
  return fallbackOrder.find((sz) => isSizeAvailableForProduct(product, sz)) || product.sizes[0];
}

export const REVIEWS = [
  {
    id: 'rev-1',
    author: '구름비숑맘',
    petInfo: '비숑 프리제 · 5.2kg · 가슴 42cm · M 착용',
    productName: '에스프레소 카고 하네스 베스트 (OP-2701-V2)',
    rating: 5,
    date: '2027.03.18',
    title: '비숑 털 눌림 없이 핏이 탄탄해서 인생 산책복 됐어요',
    body: '상품별 실측 단면표 보고 M(의류 가슴 45cm) 선택했는데 털 풍성한 5.2kg 비숑에게 딱 여유 있게 맞아요. 무광 카고 질감이 실물이 훨씬 고급스럽고 등판 듀얼 D링이 튼튼해서 리드줄만 바로 걸고 나갑니다. 단품이라 70g 니트랑 같이 입히니 찰떡이에요.',
    verified: true,
  },
  {
    id: 'rev-2',
    author: '테디웨스티',
    petInfo: '웨스티 · 6.8kg · 가슴 47cm · L 착용',
    productName: '워시드 데님 D링 하네스 베스트 (OP-2702-V2)',
    rating: 5,
    date: '2027.03.15',
    title: '웨스티 체형에 딱! 앞 스냅 3초라 산책 준비가 너무 편해요',
    body: '웨스티가 흉통이 탄탄해서 일반 소형견 옷은 늘 작았는데 실측 가슴 50cm L 사이즈가 여유 있게 잘 맞아요. 머리 위로 안 씌우고 앞 스냅만 똑딱 채우면 끝나고, 일체형 용접 D링 박음질이 정말 탄탄해서 당김이 있어도 안심됩니다.',
    verified: true,
  },
  {
    id: 'rev-3',
    author: '모찌누나',
    petInfo: '비숑 프리제 · 4.6kg · 가슴 41cm · M 착용',
    productName: '차콜 핀스트라이프 골지 니트 베스트 (OP-2703-V2)',
    rating: 5,
    date: '2027.03.12',
    title: '70g 초경량이라 무료배송 맞추려고 같이 담았다가 매일 입혀요',
    body: '에스프레소 베스트 담고 무료배송 채우려고 함께 주문했는데 진짜 70g이라 무게감이 거의 없어요. 신축성 좋은 면 혼방 골지라 애견카페에서 실내복으로 입히기 최고고, 크림 시보리 마감 덕분에 겨드랑이 털 엉킴도 전혀 없습니다.',
    verified: true,
  },
  {
    id: 'rev-4',
    author: '식빵코기네',
    petInfo: '웰시코기 · 9.8kg · 가슴 53cm · XL 착용',
    productName: '프렌치 마리니에르 발수 윈드브레이커 (OP-2704-V2)',
    rating: 5,
    date: '2027.03.09',
    title: '57cm 코기 XL 핏에 털 끼임 방지 지퍼까지 완벽해요',
    body: '코기 가슴둘레에 맞는 감성 바람막이 찾기가 쉽지 않은데 의류 실측 57cm XL가 여유롭게 맞아요. 겉감은 봄비 튕겨내는 발수 폴리고 안감은 부드러운 코튼 스트라이프라 소매 접어 입히면 성수동에서 시선 집중입니다.',
    verified: true,
  },
];

export const FAQS = [
  {
    q: '상품마다 실측 사이즈(cm)와 출시 사이즈가 다른 이유가 무엇인가요?',
    a: 'OAT & PAW는 4개 전문 파트너 공장의 실제 평면 실측(가슴둘레·등길이 cm)을 숨김없이 그대로 공개합니다. V2-01 카고 베스트와 V2-02 데님 베스트는 최대 의류 가슴둘레 50cm(S~L)까지 제작되어 XL를 정직하게 미출시 표시하며, V2-03 골지 니트(S~XL 최대 58cm)와 V2-04 윈드브레이커(SM~XL 최대 57cm)는 대형 웨스티와 웰시코기 XL까지 넉넉하게 착용할 수 있습니다.',
  },
  {
    q: '배송 기간과 ₩50,000 무료배송 조합 팁이 궁금해요.',
    a: '전 상품은 출고 전 실물 검수를 거쳐 웨이하이(위해) 직배송 특송으로 발송됩니다. 결제 및 개인통관고유부호 확인 후 영업일 기준 평균 4~6일 내에 도착하며 ₩50,000 이상 주문 시 무료배송(미만 시 ₩3,500)입니다. 하네스 베스트(₩28,900~₩29,900)에 70g 초경량 골지 니트(₩24,900)를 함께 담으시면 무료배송과 레이어드 코디를 한 번에 해결할 수 있습니다.',
  },
  {
    q: '개인통관고유부호(PCCC)는 왜 꼭 입력해야 하나요?',
    a: '해외직구 특송 통관 절차상 수령인 본인 명의의 개인통관고유부호(대문자 P로 시작하는 13자리)가 필수입니다. 관세청 유니패스(unipass.customs.go.kr) 또는 모바일 관세청 앱에서 1분 만에 무료로 조회·발급하실 수 있으며, 수령인 성함·휴대폰 번호와 일치해야 지연 없이 통관됩니다.',
  },
  {
    q: '소재별 세탁 관리 방법과 교환·반품 기준을 알려주세요.',
    a: '제품 수령 후 7일 이내 미착용·택(Tag) 훼손 없음·털 부착 및 오염이 없는 새 상품 상태에 한해 교환·반품이 가능합니다. 워시드 코튼 데님과 면 혼방 골지 니트는 찬물·미온수 단독 손세탁을 권장하며, 무광 카고 베스트와 발수 폴리에스터 윈드브레이커는 가벼운 오염 시 부드러운 젖은 천으로 닦아 그늘에서 건조해 주세요.',
  },
];

export const LEGAL_DOCS = {
  terms: {
    title: '이용약관',
    body: [
      '제1조 (목적) 본 약관은 OAT & PAW(오트앤포, 이하 "스토어")가 운영하는 온라인 스토어에서 제공하는 반려견 의류 및 관련 서비스의 이용 조건과 절차에 관한 사항을 규정합니다.',
      '제2조 (주문 및 계약 성립) 고객이 주문서를 제출하고 선택한 결제 수단(간편결제 링크 또는 1:1 주문 확인)을 통해 결제가 완료된 시점에 매매 계약이 성립됩니다.',
      '제3조 (배송 및 통관) 본 스토어의 상품은 해외 검수 센터(웨이하이 특송)를 통해 직배송되며, 수령인의 개인통관고유부호 오기재로 인한 통관 지연 시 안내에 따라 정정이 필요할 수 있습니다.',
      '제4조 (청약철회 및 환불) 상품 수령일로부터 7일 이내 미착용·택 유지 상태에 한해 교환 및 환불을 신청할 수 있으며, 단순 변심 시 왕복 국제/국내 반품 배송비가 부과될 수 있습니다. 제품 불량·오배송 시 배송비는 전액 스토어가 부담합니다.',
    ],
  },
  privacy: {
    title: '개인정보처리방침',
    body: [
      '1. 수집 항목: 수령인 성함(국문/영문), 휴대폰 번호, 배송지 주소(우편번호 포함), 개인통관고유부호(PCCC), 주문 상품 및 배송 메모.',
      '2. 수집 및 이용 목적: 주문 확인, 해외직구 세관 통관 대행, 국내 택배 배송, 고객 상담 및 A/S 처리.',
      '3. 보유 및 이용 기간: 전자상거래 등에서의 소비자보호에 관한 법률에 따라 계약 또는 청약철회 및 대금결제·재화 공급 기록은 5년간 안전하게 보관 후 지체 없이 파기합니다.',
      '4. 제3자 제공: 원활한 국제 특송 및 국내 배송을 위해 물류 파트너사 및 관세청 통관 시스템에 배송·통관 필수 정보만 최소한으로 제공됩니다.',
    ],
  },
  overseas: {
    title: '해외직구 및 통관 안내',
    body: [
      '• OAT & PAW의 전 상품은 100% 실물 검수 후 웨이하이 전용 물류센터에서 항공/해운 특송으로 안전하게 발송됩니다.',
      '• 자가사용 목적의 미화 $150 이하(배송비 포함) 주문은 관·부가세가 면제됩니다. 동일 날짜에 타 해외직구 주문과 합산 과세되지 않도록 유의해 주세요.',
      '• 통관 시 수령인 성함, 휴대폰 번호, 개인통관고유부호(P+숫자 12자리)가 반드시 일치해야 합니다.',
      '• 문의 및 통관 정정 지원: Instagram DM @oatandpaw.official 또는 주문 확인 채널을 통해 평일 10:00–18:00 신속히 도와드립니다.',
    ],
  },
};
