import React, { useEffect, useRef, useState } from "react";
import profileImage from "../../../images/aboutme.png";

const careers = [
  {
    company: "한국마사회 통합정보관리 발매매출 팀", role: "Java Backend Developer", period: "2025.05 — 현재", team: "개발 인원 3명", stack: "Java · JavaScript · 전자정부프레임워크 · Oracle · MySQL · SVN · Jenkins · SpringBoot3",
    sections: [
      ["① 시스템 마이그레이션", ["Unix → Linux 서버 전환하며 기존 eGovFramework → SpringBoot3 및 Java21 환경으로 마이그레이션", "신규 실행 환경에 맞춰 프로젝트 소스 및 설정 수정", "개발서버에서 서버 세부 설정을 직접 수행하고 해당 환경을 토대로 QA·운영 환경 수정", "기존 라이브러리 호환성 검토 및 테스트 진행", "전체 테스트로 시스템 전환에 따른 기능 정상 동작 및 호환성 검증"]],
      ["② 종이구매표 대체를 위한 Web 구매표 개발", ["종이 구매표를 대체할 페이지를 개발하고 온라인 마권구매 앱 더비온과 동일한 사용자 경험 제공", "기본 모드·큰글씨 모드·이지 모드 간 화면 전환 기능 구현", "구매표 QR 생성 기능 개발"]],
      ["③ 차세대 앱 문의게시판 개발", ["문의 등록·조회·수정·삭제 기능 개발", "관리자 권한에 따른 댓글 작성·수정·삭제 기능 접근 제어 구현", "댓글 작성·수정·삭제 및 엑셀 다운로드 시 비밀번호 검증 로직 적용", "관리자 전용 엑셀 다운로드 기능 개발"]],
      ["④ 마권 QR·일련번호 조회 기능 개발", ["QR 촬영 또는 일련번호 입력만으로 마권 적중 여부 및 상태를 즉시 조회하도록 개발", "별도 앱 설치·로그인 없이 이용 가능하도록 구현하여 사용자 접근성 개선"]],
      ["⑤ 숨은 잔액 조회·환급 신청 기능 개발", ["휴대폰 본인인증 기반 예치금·포인트 조회 및 환급 신청 프로세스 개발", "키로깅 방지(ASTX), 단방향 해시 세션 위변조 감지, 세션 타임아웃(30분), URL 직접 접근 방지 적용", "한 사람당 1회 신청 제한 정책 로직 구현"]],
      ["⑥ 직원용 앱 성능 개선", ["온라인 매출 조회 SQL 튜닝으로 조회 속도를 40초 이상에서 5~7초로 단축(약 85% 개선)", "하드코딩된 경마일 데이터를 동적 조회 구조로 개선하여 운영 효율 향상"]],
      ["⑦ 직원용 앱 생체인증 및 버전 관리 기능 개발", ["개인정보 유출 사고를 일차적으로 대비하기 위한 생체인증 로그인 기능을 모바일 개발자와 협업하여 개발", "앱 버전 및 강제 업데이트 정책 관리를 위한 DB 설계", "최신 버전 사용 시 불필요한 안내 팝업이 노출되지 않도록 분기 로직 구현"]],
      ["⑧ 직원용 자산관리 앱 로그인 보안 강화", ["기존 사번 단일 인증 방식을 사번 + 문자 인증 2단계 로그인으로 개선"]],
      ["⑨ 직원용 설문조사·알림 관리 기능 개발", ["설문조사 독려 메일 수신거부 기능 개발", "홈페이지 내 알림 끄기 토글 기능 개발"]],
      ["⑩ 웹 취약점 개선", ["농림부 주관 상반기·하반기 웹 취약점 개선", "SM 자체 보안 취약점 개선 과제 수행"]],
    ],
  },
  {
    company: "삼성디스플레이 CAE Answer", role: "Java Backend Developer (메인 담당)", period: "2023.04 — 2025.03 (23개월)", team: "개발 인원 2명", stack: "Java · JavaScript · Spring Framework · Oracle · Git",
    sections: [["신규 분석 Report 메뉴 개발", ["요구사항 분석부터 설계·개발·배포까지 전 과정 단독 수행", "Heatmap 등 시각화 라이브러리를 도입하고 커스터마이징 미지원 PDF 뷰어 소스를 직접 분석·수정해 UI 재구성"]], ["웹페이지 리뉴얼 지원", ["퍼블리싱 HTML에 맞춰 JS를 재수정하고 Report 메뉴 담당 및 전체 메뉴 테스트 진행"]], ["VOC 대응·유지보수", ["중복 코드를 공통 함수로 추출·정리하고 2인 개발팀 메인 담당으로 23개월간 안정적 운영"]]],
  },
  {
    company: "삼성전자 YourService (글로벌 A/S 고객센터)", role: "Java Backend Developer", period: "2021.11 — 2022.12 (13개월)", team: "개발 인원 6명+", stack: "Java · JavaScript · Spring Framework · Oracle · SVN · Jenkins",
    sections: [["삼성 표준 디자인 가이드라인 적용", ["69개국 서비스 전체 화면을 단독 수정하고 69개국 전체 테스트를 주도"]], ["App N Service 연계", ["100개국+ 규모 App N Service와 69개국 YourService 간 연계 개발", "국가 범위 차이에 따른 예외 입력값 처리 로직 추가"]], ["글로벌 기능 개발", ["SAP팀과 Extended Warranty·SSO 딥링크·Survey 기능을 개발하고 지원 국가 확장", "SpotBugs 및 SWAT 기반 코드 품질 개선"]]],
  },
  {
    company: "LH 스마트홈 관리자 페이지", role: "Java Backend Developer", period: "2021.06 — 2021.10 (4개월)", team: "개발 인원 7명", stack: "Java · JavaScript · 전자정부프레임워크 · MySQL · GitLab",
    sections: [["시스템 관리자 페이지", ["건강 방송·소식·뉴스 콘텐츠 관리, 회원 관리 및 앱 메뉴 관리 기능 구현", "단지별·검사별 이용 통계 조회 기능 구현"]], ["단지·보건소 관리자 페이지", ["회원 측정 이력과 기간별·항목별 통계 조회, 보건소 프로그램 등록·수정·삭제 구현"]], ["공통 기능", ["Apache POI 기반 엑셀 다운로드 기능 구현(대량 데이터 조회 및 다운로드 지원)"]]],
  },
];

function CareerSummary({ onBack }) {
  return <div className="career-summary"><button type="button" className="career-summary__back" onClick={onBack}>‹　경력 업데이트로 돌아가기</button><div className="career-summary__heading"><div><p>Career overview</p><h1>경력 요약</h1><span>Java Backend Developer로서의 주요 경험과 성과를 한눈에 확인하세요.</span></div><b>2021 — 현재</b></div><div className="career-summary__stats"><article><strong>4</strong><span>프로젝트</span></article><article><strong>5년+</strong><span>개발 경력</span></article><article><strong>10+</strong><span>주요 업무 영역</span></article><article><strong>69개국</strong><span>글로벌 서비스</span></article></div><section className="career-summary__section"><h2>경력 타임라인</h2><div className="career-summary__timeline">{careers.map((career, index) => <button type="button" key={career.company} onClick={onBack}><i className={index === 0 ? "is-current" : ""} /><span><strong>{career.company}</strong><small>{career.role} · {career.period}</small></span><b>›</b></button>)}</div></section><section className="career-summary__section"><h2>핵심 성과</h2><div className="career-summary__achievements"><article><strong>시스템 마이그레이션</strong><span>Unix → Linux 서버 전환<br />eGovFramework → SpringBoot3·Java21</span></article><article><strong>글로벌 서비스 경험</strong><span>삼성전자 글로벌 A/S 플랫폼(69개국)<br />삼성디스플레이·한국마사회 개발·운영</span></article><article><strong>데이터·성능 개선</strong><span>Oracle/MySQL 기반 서비스 개발<br />쿼리 튜닝으로 조회속도 85% 개선</span></article><article><strong>보안·인증 설계</strong><span>인증·세션·보안 로직 설계 및 운영<br />안전한 사용자 접근 제어 구현</span></article><article><strong>End-to-End 개발</strong><span>신규 기능 설계부터 개발·배포까지<br />운영 개선까지 전 과정 수행</span></article><article><strong>운영 안정화</strong><span>운영 환경 장애 대응 및 VOC 처리<br />서비스 안정화와 유지보수 경험</span></article></div></section></div>;
}

function CareerApp({ onOpenTechStack }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [showSummary, setShowSummary] = useState(false);
  const mainRef = useRef(null);
  useEffect(() => { mainRef.current?.scrollTo({ top: 0, behavior: "instant" }); }, [showSummary]);
  return <div className="career-settings"><header className="career-settings__top"><button type="button">‹</button><span>설정</span><label><span>⌕</span><input placeholder="설정 검색" aria-label="설정 검색" /></label><span>−　□　×</span></header><div className="career-settings__layout"><aside><div className="career-settings__profile"><img src={profileImage} alt="kwon soyun 프로필" /><div><b>kwon soyun</b><small>로컬 계정</small></div></div>{["홈", "시스템", "Bluetooth 및 장치", "네트워크 및 인터넷", "개인 설정", "앱", "계정", "시간 및 언어", "게임", "접근성", "개인 정보 및 보안", "Windows 업데이트"].map((item) => <button type="button" className={item === "Windows 업데이트" ? "is-active" : ""} key={item}>{item}</button>)}</aside><main ref={mainRef}>{showSummary ? <CareerSummary onBack={() => setShowSummary(false)} /> : <><div className="career-settings__breadcrumb">Windows 업데이트　›　<strong>업데이트 기록</strong></div><h1>업데이트 기록</h1><section className="career-settings__history"><div className="career-settings__history-title">경력 업데이트({careers.length})<span>⌃</span></div>{careers.map((career, index) => <article className={openIndex === index ? "is-open" : ""} key={career.company}><button type="button" className="career-settings__career-toggle" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}><span><strong>{career.company}</strong><small>{career.role}　·　{career.period}　·　{career.team}</small></span><b>{openIndex === index ? "⌃" : "⌄"}</b></button>{openIndex === index && <div className="career-settings__details"><p className="career-settings__stack"><b>기술 스택</b>{career.stack}</p>{career.sections.map(([title, items]) => <section className="career-settings__work" key={title}><h3>{title}</h3><ul>{items.map((detail) => <li key={detail}>{detail}</li>)}</ul></section>)}</div>}</article>)}</section><h2 className="career-settings__subheading">관련 설정</h2><button className="career-settings__related" type="button" onClick={() => setShowSummary(true)}>▣　경력 요약 보기 <span>›</span></button><button className="career-settings__related" type="button" onClick={onOpenTechStack}>▤　기술 스택 열기 <span>›</span></button></>}</main></div></div>;
}

export default CareerApp;
