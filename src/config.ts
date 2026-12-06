// 사이트에 보이는 글은 전부 이 파일에서 바꿉니다.
// 항목을 빈 목록([])으로 두면 그 섹션은 화면과 메뉴에서 자동으로 숨겨집니다.
export const siteConfig = {
  name: "정수진",
  title: "데이터 분석 · 정보보안",
  description: "정수진의 포트폴리오 — PaySim 이상거래 탐지, IDS 탐지 룰 프로젝트",
  accentColor: "#1d4ed8", // 템플릿 기본 강조색 그대로 (디자인 일관성 유지)
  social: {
    // 비워 둔 항목은 아이콘이 나오지 않습니다. 쓰고 싶으면 주소를 넣으면 됩니다.
    email: "",
    linkedin: "",
    twitter: "",
    github: "https://github.com/Citrusena",
  },
  aboutMe:
    "문헌정보학을 전공했고, iOS 기술 지원 상담 일을 하며 지금은 서울사이버대학교 빅데이터·정보보안학과에서 공부하고 있습니다. 정보를 모으고 분류하던 습관을 데이터와 보안으로 넓혀, 공개 송금 데이터에서 사기 거래를 찾고 웹 공격을 잡아내는 탐지 룰을 만들고 있습니다. 무엇을 찾았는지와 함께 왜 그렇게 판단했는지를 기록으로 남기는 것을 중요하게 생각합니다.",
  skills: ["SQL (SQLite)", "Python", "Git · GitHub", "Wireshark", "IDS 탐지 룰"],
  projects: [
    {
      name: "PaySim 이상거래 탐지",
      // 숫자 출처: paysim-fraud 저장소 README와 notes.md (PaySim 데이터를 SQL로 직접 센 값)
      //   사기 8,213건, 그중 기존 규칙(isFlaggedFraud)이 잡은 16건
      //   잡은 비율 0.19% = 16 ÷ 8,213 × 100
      description:
        "모바일 송금을 본떠 만든 공개 데이터 PaySim에서 사기 거래를 찾는 프로젝트입니다. 원래 있던 탐지 규칙은 사기 8,213건 중 16건(0.19%)만 잡았고, 사기는 TRANSFER·CASH_OUT 두 거래 유형에서만 나왔습니다. 잔액 열이 사기와 정상을 거의 가르지만 데이터 설명상 믿을 수 없는 열이라, 누수(leakage) 위험으로 따로 기록했습니다. SQL로 데이터를 살피고 피처를 만든 뒤 탐지 모델 단계로 넘어갔습니다.",
      // 저장소가 비공개면 방문자에게는 404가 뜹니다. 공개로 바꾸거나, 이 줄을 지우면 링크 없는 카드가 됩니다.
      link: "https://github.com/Citrusena/paysim-fraud",
      skills: ["SQL", "SQLite", "Python", "Git"],
    },
    {
      name: "IDS 탐지 룰 — UNION 기반 SQL 인젝션",
      description:
        "IDS(침입 탐지 시스템)에서 쓰는 탐지 룰을 직접 만들고 있습니다. 첫 대상은 UNION 문으로 다른 테이블의 데이터를 빼내는 SQL 인젝션 공격으로, 이 공격이 담긴 요청을 잡아내는 룰을 작성하고 있습니다. (진행 중)",
      // 저장소가 생기면 아래 줄의 // 를 지우고 주소를 넣으세요. 링크가 있으면 카드 오른쪽 위에 화살표가 생깁니다.
      // link: "https://github.com/Citrusena/저장소이름",
      skills: ["IDS", "SQL Injection", "탐지 룰"],
    },
  ],
  experience: [
    {
      company: "IT 고객센터",
      title: "iOS 기술 지원 상담",
      dateRange: "재직 중",
      bullets: [
        "iPhone·iPad 등 iOS 기기 사용 문제를 상담으로 진단하고 해결 방법을 안내",
        "본인 확인 등 보안 절차를 지키며 상담 진행",
      ],
    },
  ],
  education: [
    {
      school: "서울사이버대학교",
      degree: "빅데이터·정보보안학과",
      dateRange: "재학 중",
      achievements: [
        "인터넷 보안, AI창의융합전략 등 수강",
        "GitHub Pages로 이 포트폴리오를 직접 만들고 배포",
      ],
    },
    {
      school: "숭의여자대학교",
      degree: "문헌정보과",
      dateRange: "졸업",
      achievements: [],
    },
  ],
};
