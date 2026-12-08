/**
 * AI Security Lab — content data
 * Edit this file to add news, publications, or members.
 * See HOW_TO_UPDATE.md for a step-by-step guide.
 */

/* ---------------- NEWS ---------------- */
/* Newest first. Stable id; date: "YYYY-MM" or "YYYY-MM-DD" at the verified precision. */
const NEWS = [
  {
    id: "cybiasbench-neurips-2026",
    date: "2026-12-08",
    tagKo: "학회 발표",
    tagEn: "Conference Presentation",
    titleKo: "CyBiasBench: Benchmarking Bias in LLM Agents for Cyber-Attack Scenarios",
    titleEn: "CyBiasBench: Benchmarking Bias in LLM Agents for Cyber-Attack Scenarios",
    subtitleKo: "NeurIPS 2026 Evaluations & Datasets Track · 포스터 발표 완료",
    subtitleEn: "NeurIPS 2026 Evaluations & Datasets Track · Presented as a poster",
    bodyKo: "김현준 교수가 공동 교신저자로 참여한 논문입니다. 사이버 공격 시나리오에서 LLM 에이전트의 행동 편향과 작업 수행 성능을 분석했습니다. 2026년 12월 8일 시드니에서 포스터 발표를 마쳤습니다.",
    bodyEn: "Prof. Hyunjun Kim is a co-corresponding author of this paper, which analyzes behavioral bias and task performance in LLM agents across cyber-attack scenarios. It was presented as a poster on December 8, 2026, in Sydney.",
    sourceUrl: "https://neurips.cc/virtual/2026/loc/sydney/poster/139207",
  },
  {
    id: "vulscope-emse-2026",
    date: "2026-12-05",
    tagKo: "논문 게재",
    tagEn: "Paper Published",
    titleKo: "VulScope: Software vulnerability detection via local context analysis and verification",
    titleEn: "VulScope: Software vulnerability detection via local context analysis and verification",
    subtitleKo: "Empirical Software Engineering 온라인 게재",
    subtitleEn: "Published online in Empirical Software Engineering",
    bodyKo: "김현준 교수가 공동 제1저자로 참여한 논문이 2026년 12월 5일 Empirical Software Engineering에 온라인 게재되었습니다. 소프트웨어 취약점을 국소 문맥 분석과 검증을 통해 탐지하는 연구입니다.",
    bodyEn: "Co-first-authored by Prof. Hyunjun Kim, this paper was published online in Empirical Software Engineering on December 5, 2026. It studies software vulnerability detection through local context analysis and verification.",
    sourceUrl: "https://doi.org/10.1007/s10664-026-10884-6",
  },
  {
    id: "trident-ieee-access-2026",
    date: "2026-12-02",
    tagKo: "논문 게재",
    tagEn: "Paper Published",
    titleKo: "The Trident: A Minimum Symmetric Clause Gadget for 3SAT to 3-Coloring",
    titleEn: "The Trident: A Minimum Symmetric Clause Gadget for 3SAT to 3-Coloring",
    subtitleKo: "IEEE Access Early Access 게재",
    subtitleEn: "Published in IEEE Access (Early Access)",
    bodyKo: "김현준 교수가 참여한 논문이 2026년 12월 2일 IEEE Access에 Early Access로 게재되었습니다. 3SAT를 그래프 3-색칠 문제로 환원할 때 세 입력 리터럴의 순열 대칭성을 보존하는 절 가젯의 최소성과 유일성을 분석하고, Lean 4 전수 열거로 결과를 검증한 연구입니다.",
    bodyEn: "Co-authored by Prof. Hyunjun Kim, this paper was published in IEEE Access as an Early Access article on December 2, 2026. It studies the minimality and uniqueness of a clause gadget that preserves permutation symmetry among the three input literals in the reduction from 3SAT to graph 3-coloring, corroborating the result through exhaustive enumeration in Lean 4.",
    sourceUrl: "https://doi.org/10.1109/ACCESS.2026.3759568",
  },
  {
    id: "fgcs-2026",
    date: "2026-03",
    tagKo: "논문 게재",
    tagEn: "Paper Published",
    titleKo: "Towards an efficient dataflow-flexible accelerator by finding optimal dataflows of DNNs",
    titleEn: "Towards an efficient dataflow-flexible accelerator by finding optimal dataflows of DNNs",
    subtitleKo: "Future Generation Computer Systems 게재",
    subtitleEn: "Published in Future Generation Computer Systems",
    bodyKo: "김현준 교수가 공동 제1저자로 참여한 논문입니다. DNN의 최적 데이터플로우 탐색을 통한 가속기 설계를 다루며, 176권(2026년 3월), 논문 번호 108123으로 게재되었습니다.",
    bodyEn: "Co-first-authored by Prof. Hyunjun Kim, this paper studies accelerator design through optimal DNN dataflow exploration. It was published in volume 176 (March 2026), article 108123.",
    sourceUrl: "https://doi.org/10.1016/j.future.2025.108123",
  },
  {
    id: "faculty-appointment-2026",
    date: "2026-03-01",
    tagKo: "교원 부임",
    tagEn: "Faculty",
    titleKo: "김현준 교수, 명지대학교 컴퓨터정보통신공학부 조교수 부임",
    titleEn: "Prof. Hyunjun Kim Joins Myongji University as Assistant Professor",
    bodyKo: "김현준 교수가 2026년 3월 1일 명지대학교 컴퓨터정보통신공학부 조교수로 부임하였습니다.",
    bodyEn: "Prof. Hyunjun Kim joined the Dept. of Computer, Information and Communications Engineering at Myongji University as Assistant Professor on March 1, 2026.",
  },
];

/* ---------------- PUBLICATIONS ---------------- */
/* type: "journal" | "conference"; status: "published" | "accepted".
 * authors uses "**Name**" to bold the PI. Keep accepted papers distinct from published papers.
 * Published-paper year is the formal citation year; the list uses the online
 * publication year when publishedOnline is supplied. For a journal accepted
 * but not yet published, use its acceptance year until publication details exist.
 * showInPublications: false counts a paper in totals but leaves it out of the publication list.
 */
const PUBLICATIONS = [
  {
    year: 2026,
    type: "conference",
    status: "published",
    showInPublications: true,
    newsId: "cybiasbench-neurips-2026",
    titleKo: "CyBiasBench: Benchmarking Bias in LLM Agents for Cyber-Attack Scenarios",
    titleEn: "CyBiasBench: Benchmarking Bias in LLM Agents for Cyber-Attack Scenarios",
    authors: "Taein Lim, Seongyong Ju, Munhyeok Kim, **Hyunjun Kim**, Hoki Kim",
    venue: "NeurIPS 2026 Evaluations & Datasets Track · Poster",
    noteKo: "공동 교신저자",
    noteEn: "Co-corresponding author",
    linkLabel: "NeurIPS",
    link: "https://neurips.cc/virtual/2026/loc/sydney/poster/139207",
  },
  {
    year: 2027,
    type: "journal",
    status: "published",
    showInPublications: true,
    publishedOnline: "2026-12-05",
    newsId: "vulscope-emse-2026",
    titleKo: "VulScope: Software vulnerability detection via local context analysis and verification",
    titleEn: "VulScope: Software vulnerability detection via local context analysis and verification",
    authors: "**Hyunjun Kim**, Younghan Lee, Woorim Han, Subin Yun, Kang-Won Lee, Yunheung Paek",
    venue: "Empirical Software Engineering, vol. 32, article 77",
    noteKo: "공동 제1저자",
    noteEn: "Co-first author",
    linkLabel: "DOI",
    link: "https://doi.org/10.1007/s10664-026-10884-6",
  },
  {
    year: 2026,
    type: "journal",
    status: "published",
    publishedOnline: "2026-12-02",
    newsId: "trident-ieee-access-2026",
    titleKo: "The Trident: A Minimum Symmetric Clause Gadget for 3SAT to 3-Coloring",
    titleEn: "The Trident: A Minimum Symmetric Clause Gadget for 3SAT to 3-Coloring",
    authors: "Minkyoung Cho, **Hyunjun Kim**, Incheol Shin",
    venue: "IEEE Access, Early Access",
    linkLabel: "DOI",
    link: "https://doi.org/10.1109/ACCESS.2026.3759568",
  },
  {
    year: 2026,
    type: "journal",
    status: "published",
    titleKo: "Towards an efficient dataflow-flexible accelerator by finding optimal dataflows of DNNs",
    titleEn: "Towards an efficient dataflow-flexible accelerator by finding optimal dataflows of DNNs",
    authors: "**Hyunjun Kim**, Whoi Ree Ha, Yongseok Lee, Dongju Lee, Jongwon Lee, Deumji Woo, Jonghee Yoon, Jemin Lee, Yongin Kwon, Yunheung Paek",
    venue: "Future Generation Computer Systems, vol. 176, article 108123",
    noteKo: "공동 제1저자",
    noteEn: "Co-first author",
    linkLabel: "DOI",
    link: "https://doi.org/10.1016/j.future.2025.108123",
  },
  {
    year: 2023,
    type: "conference",
    status: "published",
    titleKo: "Exploring Clustered Federated Learning's Vulnerability against Property Inference Attack",
    titleEn: "Exploring Clustered Federated Learning's Vulnerability against Property Inference Attack",
    authors: "**Hyunjun Kim**, Yungi Cho, Younghan Lee, Ho Bae, Yunheung Paek",
    venue: "International Symposium on Research in Attacks, Intrusions and Defenses (RAID)",
    noteKo: "공동 제1저자",
    noteEn: "Co-first author",
    linkLabel: "DOI",
    link: "https://doi.org/10.1145/3607199.3607218",
  },
  {
    year: 2023,
    type: "journal",
    status: "published",
    titleKo: "Modeling and Library Support for Early-Stage Exploration of Sparse Tensor Accelerator Designs",
    titleEn: "Modeling and Library Support for Early-Stage Exploration of Sparse Tensor Accelerator Designs",
    authors: "Whoi Ree Ha, **Hyunjun Kim**, Yunheung Paek",
    venue: "IEEE Access, vol. 11, pp. 55361–55369",
    noteKo: "공동 제1저자",
    noteEn: "Co-first author",
    linkLabel: "DOI",
    link: "https://doi.org/10.1109/ACCESS.2023.3278274",
  },
  {
    year: 2021,
    type: "journal",
    status: "published",
    titleKo: "Panop: Mimicry-Resistant ANN-Based Distributed NIDS for IoT Networks",
    titleEn: "Panop: Mimicry-Resistant ANN-Based Distributed NIDS for IoT Networks",
    authors: "**Hyunjun Kim**, Sunwoo Ahn, Whoi Ree Ha, Hyunjae Kang, Dong Seong Kim, Huy Kang Kim, Yunheung Paek",
    venue: "IEEE Access, vol. 9, pp. 111853–111864",
    noteKo: "제1저자",
    noteEn: "First author",
    linkLabel: "DOI",
    link: "https://doi.org/10.1109/ACCESS.2021.3103015",
  },
];

const PUB_STATS = { count: PUBLICATIONS.length };
const FOUNDED_YEAR = 2026;

/* ---------------- PATENTS ---------------- */
const PATENTS = [
  {
    titleKo: "IoT 시스템의 비정상행위 탐지 방법 및 그 장치",
    titleEn: "Method and Apparatus for Detecting Anomalous Behavior in IoT Systems",
    no: "10-2609592",
    inventors: "Yunheung Paek, Hyunjun Kim, Sunwoo Ahn, Whoi Ree Ha",
    filed: "2021.12",
    registered: "2023.11",
    link: "https://patents.google.com/patent/KR102609592B1/ko",
  },
];

/* ---------------- FUNDED PROJECTS ---------------- */
const PROJECTS = [
  {
    titleKo: "비수학적 접근법 중심의 암호화된 신경망 데이터 영오차 처리 기술",
    titleEn: "Zero-Error Processing Technology for Encrypted Neural Network Data via Non-Mathematical Approaches",
    period: "2023.09 – 2025.08",
  },
  {
    titleKo: "익명화된 기밀실행을 이용한 전주기적 데이터 프라이버시 보호 기술 개발",
    titleEn: "Full-Lifecycle Data Privacy Protection Technology Using Anonymized Confidential Execution",
    period: "2024.06 – 2025.08",
  },
  {
    titleKo: "전장부품용 Secure HW/SW 통합 아키텍처 기술개발",
    titleEn: "Secure HW/SW Integrated Architecture Technology for Automotive Components",
    period: "2024.04 – 2025.12",
  },
  {
    titleKo: "개방형 엣지 AI 반도체 설계 및 SW 플랫폼 기술개발",
    titleEn: "Open Edge AI Semiconductor Design and SW Platform Technology Development",
    period: "2023.06 – 2024.02",
  },
  {
    titleKo: "IoT 디바이스 자율 신뢰보장 기술 및 글로벌 표준기반 IoT 통합보안 오픈 플랫폼 기술개발",
    titleEn: "Autonomous Trust Assurance for IoT Devices and Global Standard-Based IoT Integrated Security Open Platform",
    period: "2019.01 – 2021.12",
  },
];

/* ---------------- EXPERIENCE / EDUCATION ---------------- */
const EXPERIENCE = [
  { periodKo: "2026.03 – 현재", periodEn: "2026.03 – Present", titleKo: "명지대학교 컴퓨터정보통신공학부 컴퓨터공학전공 조교수", titleEn: "Assistant Professor, Computer Engineering Major, School of Computer, Information and Communications Engineering, Myongji University" },
  { periodKo: "2025.09 – 2026.02", periodEn: "2025.09 – 2026.02", titleKo: "서울대학교 컴퓨터연구소 연수연구원", titleEn: "Research Fellow, Institute of Computer Technology, Seoul National University" },
  { periodKo: "2025.09 – 2026.02", periodEn: "2025.09 – 2026.02", titleKo: "명지대학교 보안경영공학과 객원교수", titleEn: "Adjunct Professor, Dept. of Security Management Engineering, Myongji University" },
  { periodKo: "2024.09 – 2026.02", periodEn: "2024.09 – 2026.02", titleKo: "숭실대학교 AI테크노융합학과 강사", titleEn: "Lecturer, Dept. of AI Techno-Convergence, Soongsil University" },
];

const EDUCATION = [
  { periodKo: "2018.03 – 2025.08", periodEn: "2018.03 – 2025.08", titleKo: "서울대학교 전기·정보공학부 석박사통합과정 졸업", titleEn: "Ph.D. (Integrated M.S.–Ph.D.), Dept. of Electrical and Computer Engineering, Seoul National University" },
  { periodKo: "2014.03 – 2018.02", periodEn: "2014.03 – 2018.02", titleKo: "서울대학교 전기·정보공학부 학사 졸업", titleEn: "B.S., Dept. of Electrical and Computer Engineering, Seoul National University" },
];

/* ---------------- LAB MEMBERS ---------------- */
/* Use each member's confirmed English name; keep the Korean name until provided.
 * Omit optional interests, photo, and email unless confirmed. Example:
   {
     nameKo: "홍길동", nameEn: "홍길동",
     roleKo: "석사과정", roleEn: "M.S. Student",
     departmentKo: "보안경영공학과",
     departmentEn: "Department of Security Management Engineering",
     // interestKo: "LLM 및 에이전트 보안", interestEn: "LLM and Agent Security",
     // photo: "images/members/hong.jpg",
     // email: "example@mju.ac.kr"
   }
*/
const MEMBERS = [
  {
    nameKo: "이민용",
    nameEn: "이민용",
    roleKo: "석사과정",
    roleEn: "M.S. Student",
    departmentKo: "보안경영공학과",
    departmentEn: "Department of Security Management Engineering",
    interestKo: "AI 기반 바이너리 분석",
    interestEn: "AI-based Binary Analysis",
  },
  {
    nameKo: "김채린",
    nameEn: "김채린",
    roleKo: "학부연구생",
    roleEn: "Undergraduate Researcher",
    departmentKo: "컴퓨터정보통신공학부 컴퓨터공학전공",
    departmentEn: "Computer Engineering Major, School of Computer, Information and Communications Engineering",
    interestKo: "에이전트 보안",
    interestEn: "Agent Security",
  },
  {
    nameKo: "원종빈",
    nameEn: "원종빈",
    roleKo: "학부연구생",
    roleEn: "Undergraduate Researcher",
    departmentKo: "컴퓨터정보통신공학부 컴퓨터공학전공",
    departmentEn: "Computer Engineering Major, School of Computer, Information and Communications Engineering",
    interestKo: "에이전트 보안",
    interestEn: "Agent Security",
  },
];
