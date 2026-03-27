import { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "1",
    sku: "RM-01",
    name: "로즈마리 에센셜 오일",
    subtitle: "100% 유기농 에센셜 오일",
    price: 42000,
    description: "제주의 화산 토양과 해풍 속에서 자란 유기농 로즈마리를 고농축으로 정제한 클리니컬 등급의 증류액입니다. 강력한 정화 및 활성화 효능을 지닌 이 식물 추출물은 아로마테라피 리추얼, 두피 자극, 그리고 깊은 식물적 안정을 위해 설계되었습니다.",
    size: "50ML / 1.7 FL OZ",
    tags: ["100% 유기농", "제주산"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTGI1iyQi7afal-LhbauAv06TEzP62HM7Dk8ae-mffJWKfI3SPOw4uXZfD9a7Wwjkx6yueDdAEdE6AQE9BiRTIVHXx1mxFiNAbs4gBkTBhOvm-HOIPZ9ygz_fFk1i0XtqtoFjd1gqswLP8wLtOj1HIJJ0zd8E1yR4wU__MerhUrLZTiY7wynwv64eV-UOuyVbmSRLAxkXdzsmO1_nMNem9TjYfdgjdys-ZvVyR6JiqZx6RKgArWDjvBomzRsPfqPrTwXu85-Y6l7M",
    category: "에센셜 오일"
  },
  {
    id: "2",
    sku: "HY-02",
    name: "순수 하이드로졸 미스트",
    subtitle: "수분 공급 및 진정 미스트",
    price: 38000,
    description: "증기 증류법으로 추출한 순수 로즈마리 워터입니다. 피부의 유수분 밸런스를 조절하고 즉각적인 청량감을 선사합니다.",
    size: "150ML / 5.0 FL OZ",
    tags: ["수증기 증류", "무알코올"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2SBYjUcgWePaECalc_hvPf8NJ83zmzYFKxo5dLzqdKSYys9rgn7gZobOKBKwGF_K5Nm9Icw14AInNwHRqpZJJiwtE-0rG0qkhjG3YY8VCBJ6Xv2JBmygPgEWO684jSxe-vwIQEJJ5AqZ_ln8hVyDiNpcbsD6l1tv9KnKMBvhUR55ZoAOeqdPPP7vchQZ6eYDJSFoe3ENpKbuQUV42BS9OfVJ__VtpzD9hkMIMYi-eWPni-nIOiqkBprRV65oqHoafWY7UoxoAotk",
    category: "하이드로졸"
  },
  {
    id: "3",
    sku: "BM-03",
    name: "레스토러티브 밤",
    subtitle: "고보습 영양 밤",
    price: 32000,
    description: "건조하고 손상된 부위에 집중적인 영양을 공급하는 고농축 밤입니다. 제주의 식물성 왁스와 오일이 보호막을 형성합니다.",
    size: "30ML / 1.0 FL OZ",
    tags: ["고보습", "식물성 왁스"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1vLFo1ztnirlGRYaGrBjRtRcH9j0D0je5u38OsWztRt2AZiPm34v3szCquvOezZzge-bknoOlEg9Ksoc7mhv2--jG8BxFAHitpdbeqwjcumLmgjk62Fu_i9Qwpwa5GyrS0kpTdsilmwB7zgBNgJjqiYi044NYh3g0BiqAo9hnPpko9BXtgCwYEKRhK-PSk5p4Re1q-PeEZTDhXq5qOGkgOTWj1kbzFYeM4J2gGlFMb2GelcuieGrWG6ASHrezlwEcURdc-SbsTJY",
    category: "밤"
  },
  {
    id: "4",
    sku: "ST-04",
    name: "익스트랙션 세트",
    subtitle: "디스커버리 키트",
    price: 55000,
    description: "TETE_FARM의 핵심 포뮬러를 모두 경험해볼 수 있는 스타터 세트입니다.",
    size: "DISCOVERY KIT",
    tags: ["베스트셀러", "선물세트"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYPKmPrNSXyCXw7qGbGbvGG4hj4D1AFrb9Fw13z-fpy79W20sdDaRtXnlQeumS9y81tkdWtc_a27YGKkHEq0CsFYofOQOa16AolqZHqqY5WEaq_lO_QqCQ3PlWlz1yEb1_eTlA4fNpIVruvbSJuGX1ogiUO21XbQcSASJBQk14IFfd79x4vxqW2QdI7plpoQMHNDPVHTEJDIzNXAxWLIPlkGDPyN3Zon8j63WvuQo-XKiwF_k4ycpgmWm83YFhrKH3UXkni3LW-3A",
    category: "세트"
  }
];

export const CATEGORIES = ["전체", "에센셜 오일", "하이드로졸", "밤", "세트"];
