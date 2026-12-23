import React, { useState } from "react";
import folderIcon from "../../../images/folder.png";

const projects = [
  ["YUNtfolio", "2026-12-17 오후 2:10", "파일 폴더", ""],
];

function ProjectsApp() {
  const [view, setView] = useState("list");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className={`projects-app${mobileMenuOpen ? " is-mobile-menu-open" : ""}`}>
      <div className="projects-app__toolbar"><button type="button">‹</button><button type="button">›</button><button type="button">↑</button><button type="button">↻</button><div className="projects-app__path"><span>▣</span><b>내 PC</b><span>›</span><b>로컬 디스크 (C:)</b><span>›</span><b>Projects</b></div><label><span>⌕</span><input placeholder="Projects 검색" aria-label="Projects 검색" /></label></div>
      <div className="projects-app__actions"><button type="button" className="projects-app__menu-toggle" aria-label="탐색 메뉴 열기" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>☰</button><button type="button">＋ 새로 만들기⌄</button><button type="button">✂</button><button type="button">▣</button><button type="button">↥ 정렬⌄</button><button type="button">☷ 보기⌄</button><button type="button" className={view === "grid" ? "is-active" : ""} onClick={() => setView("grid")}>▦</button><button type="button" className={view === "list" ? "is-active" : ""} onClick={() => setView("list")}>☰</button><span>…</span></div>
      <div className="projects-app__body"><aside><h3>홈</h3><button type="button" className="is-selected">⌂　홈</button><button type="button">▧　갤러리</button><hr /><button type="button">↓　다운로드</button><button type="button">♫　음악</button><button type="button">▣　동영상</button><button type="button">▰　바탕 화면</button><button type="button">▰　문서</button><hr /><h3>내 PC</h3><button type="button">▣　로컬 디스크 (C:)</button><button type="button">◉　네트워크</button></aside><main><div className="projects-app__heading"><div><h2>Projects</h2><p>{projects.length}개 항목</p></div><span>자세히　⌄</span></div>{view === "list" ? <div className="projects-app__file-list"><div className="projects-app__file-header"><span>이름</span><span>수정한 날짜</span><span>유형</span><span>크기</span></div>{projects.map(([name, date, type, size]) => <button type="button" className="projects-app__file-row" key={name}><span><img src={folderIcon} alt="" />{name}</span><span>{date}</span><span>{type}</span><span>{size}</span></button>)}</div> : <div className="projects-app__items is-grid">{projects.map(([name, date, type]) => <button type="button" className="projects-app__item" key={name}><img src={folderIcon} alt="" /><span><strong>{name}</strong><small>{type}</small><small>{date}</small></span></button>)}</div>}</main></div>
    </div>
  );
}

export default ProjectsApp;
