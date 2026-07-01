export const siteConfig = {
  name: "원주연",
  title: "백엔드 · 보안 솔루션 엔지니어",
  description: "원주연 포트폴리오 — 백엔드 · 보안 솔루션 엔지니어",
  accentColor: "#2563eb",
  social: {
    email: "wjy6454@naver.com",
    github: "https://github.com/1juyeon",
    // linkedin, twitter는 사용하지 않아 생략했습니다. 필요하면 아래처럼 추가하세요.
    // linkedin: "https://linkedin.com/in/아이디",
  },
  aboutMe:
    "Java/Spring 기반 보안 솔루션 PrivKeeper P의 개발·유지보수를 주력으로 3년 2개월간 일했고, 최근에는 RAG/LLM 기반 AI 솔루션 개발과 컴퓨터비전 R&D까지 영역을 넓혔습니다. 단순 웹 개발에 머무르지 않고 이기종 장비 연동·보안 기능·설치 운영·AI 파이프라인까지 다뤘으며, 로그와 응답 전문을 근거로 문제의 원인을 끝까지 좁혀 나가는 방식으로 일합니다. 공부 기록은 블로그(1juyeon.github.io)에 정리하고 있습니다.",
  skills: [
    "Java",
    "Spring MVC",
    "PostgreSQL",
    "ONVIF · SOAP",
    "Python",
    "RAG · LLM",
    "Go",
    "C · C++ · Qt",
  ],
  projects: [
    {
      name: "OnviProbe — ONVIF 카메라 진단 도구 (Go)",
      description:
        "PrivKeeper P가 특정 카메라의 비밀번호를 실제로 변경할 수 있을지, 카메라를 건드리지 않고 사전에 예측하는 진단 도구를 Go로 직접 개발. 제품의 ONVIF 처리 로직을 재현하고 ONVIF 표준 기준 독립 판정을 함께 제공해, 실패 원인을 카테고리 코드로 분류.",
      skills: ["Go", "ONVIF", "SOAP", "WS-Security"],
    },
    {
      name: "utilApp — 방송 암호화(CAS) TS/EMM 분석 도구 (Qt · C++)",
      description:
        "방송 암호화 스트림을 현장에서 점검하는 사내 진단 도구를 Qt/C++로 직접 개발, 현재 사내에서 실사용 중. 특정 IP 실시간 TS 패킷 분석, 스크램블링(암호화) 적용 여부 확인, EMM 수신 여부·값 확인 기능 구현.",
      skills: ["Qt", "C++", "TS · ECM · EMM", "CAS"],
    },
    {
      name: "PrivKeeper 장애 대응 자동화 시스템 (AI · LLM)",
      description:
        "담당 제품의 고객 문의·장애를 Gemini·GPT로 자동 분류하고 대응 초안·유사 사례를 생성하는 사내 자동화 도구. AI 역량강화 프로젝트에서 대부분 단독으로 설계·개발.",
      skills: ["Python", "Gemini · GPT", "RAG", "ChromaDB", "Streamlit", "FastAPI"],
    },
    {
      name: "CCTV 이상행동 대응 RAG 솔루션 (AI · LLM)",
      description:
        "장기요양·어린이집·재난안전 가이드 문서를 RAG Knowledge Base로 구축해, 상황별 행동 권고와 6종 리포트를 자동 생성. ChromaDB + 임베딩 + 로컬 LLM(Ollama) 기반 모듈화 파이프라인 설계.",
      skills: ["Python", "RAG", "ChromaDB", "Ollama", "PyTorch"],
    },
    {
      name: "보안기능확인서 취득 · 오픈소스 대규모 최신화",
      description:
        "PrivKeeper P 보안 인증 취득 대응. 키 관리·접근통제·DB 보호·감사기록·세션 보안을 정비하고 OpenSSL 1.1.1→3.x, Tomcat 8.5→11, OpenJDK 8→21, Spring 3→7, Log4j 1→2 등 핵심 오픈소스를 대규모 업그레이드.",
      skills: ["OpenSSL", "Tomcat", "OpenJDK", "Spring", "PostgreSQL"],
    },
    {
      name: "2026 VLM 기반 정부 R&D 과제 (진행 중)",
      description:
        "VLM 기반 정부 R&D 과제에서 LLM 파트를 담당. 현재 성능 평가를 우선 진행하고 이후 LLM 파이프라인을 마무리하는 단계 (앞의 CCTV RAG 솔루션과는 별개 프로젝트).",
      skills: ["Python", "LLM", "VLM"],
    },
  ],
  experience: [
    {
      company: "코어트러스트 (CoreTrust)",
      title: "소프트웨어 엔지니어",
      dateRange: "2023 – 현재 (약 3년 2개월)",
      bullets: [
        "Java/Spring 기반 패스워드 관리 보안 솔루션 PrivKeeper P의 개발·유지보수 및 고객 환경 기술 지원 담당",
        "ONVIF·VMS·SDK 등 이기종 장비 연동 장애를 로그·응답 전문 기반으로 분석하고, 기능 실패와 장비 비표준 구현 문제를 구분하는 분석 체계 확립",
        "보안기능확인서 취득 대응: 키 관리·접근통제·DB 보호·감사기록·세션 보안 정비 및 OpenSSL·Tomcat·JDK·Spring 등 핵심 오픈소스 대규모 최신화",
        "설치·운영 환경(Tomcat, PostgreSQL, Windows Service) 구축·문서화로 유지보수성과 현장 대응력 향상",
        "직접 개발한 진단 도구(OnviProbe, utilApp)와 LLM 기반 장애대응 자동화로 반복 업무 효율화",
      ],
    },
  ],
  education: [
    {
      school: "[학교명을 입력하세요]",
      degree: "[전공 / 학위를 입력하세요]",
      dateRange: "[재학 기간을 입력하세요]",
      achievements: [
        "[관련 활동이나 성취가 있으면 입력하세요 (없으면 이 줄을 지우세요)]",
      ],
    },
  ],
};
