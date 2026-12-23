import React, { useMemo, useState } from "react";
import techStack from "../../../features/techstack/techstack.json";

const categories = ["All", "Frontend", "Backend", "DB", "Tool"];
const projectNames = { yuntfolio: "YUNtfolio" };

function SkillDots({ level }) {
  return <span className="store-app__dots" aria-label={`숙련도 ${level}/5`}>{[1, 2, 3, 4, 5].map((dot) => <i className={dot <= level ? "is-filled" : ""} key={dot} />)}</span>;
}

function TechCard({ item, onOpen }) {
  return <article className="store-app__card"><span className="store-app__icon">{item.icon}</span><div className="store-app__card-copy"><h2>{item.name}</h2><small>{item.category}</small></div><SkillDots level={item.level} /><p>{item.summary}</p><button type="button" onClick={() => onOpen(item.id)}>열기</button></article>;
}

function TechStackApp({ onOpenProjects }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [sort, setSort] = useState("level");
  const selected = techStack.find((item) => item.id === selectedId);
  const visible = useMemo(() => techStack.filter((item) => (category === "All" || item.category === category) && `${item.name} ${item.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === "name" ? a.name.localeCompare(b.name) : sort === "since" ? b.since.localeCompare(a.since) : b.level - a.level), [category, query, sort]);

  if (selected) return <div className="store-app"><header className="store-app__bar"><strong>Microsoft Store</strong><label><span>⌕</span><input placeholder="앱, 게임 등 검색" aria-label="기술 검색" /></label><span className="store-app__account">●</span></header><main className="store-app__detail"><button type="button" className="store-app__back" onClick={() => setSelectedId(null)}>‹　뒤로</button><div className="store-app__detail-head"><span className="store-app__icon store-app__icon--large">{selected.icon}</span><div><h1>{selected.name}</h1><p>{selected.category}　·　<SkillDots level={selected.level} />　·　{new Date().getFullYear() - Number(selected.since.slice(0, 4))}년</p></div></div><section><h2>사용 경험</h2>{selected.usage.map((line) => <p className="store-app__experience" key={line}>•　{line}</p>)}</section><section><h2>관련 프로젝트</h2><div className="store-app__chips">{selected.relatedProjects.map((project) => <button type="button" key={project} onClick={() => onOpenProjects?.(project)}>{projectNames[project] || project}</button>)}</div></section><section className="store-app__info"><h2>정보</h2><p>카테고리 <b>{selected.category}</b></p><p>사용 시작일 <b>{selected.since}</b></p><p>최근 사용일 <b>2026-12</b></p></section></main></div>;

  const featured = techStack.filter((item) => item.featured);
  return <div className="store-app"><header className="store-app__bar"><strong>Microsoft Store</strong><label><span>⌕</span><input placeholder="앱, 게임 등 검색" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="기술 검색" /></label><span className="store-app__account">●</span></header><div className="store-app__workspace"><aside className="store-app__sidebar"><button className="is-active" type="button">⌂<span>홈</span></button><button type="button">▦<span>앱</span></button><button type="button">▣<span>게임</span></button><button type="button">♡<span>라이브러리</span></button></aside><main className="store-app__main"><div className="store-app__title"><h1>요즘 뜨는 기술 <b>›</b></h1><p>YUNtfolio를 만든 기술을 앱처럼 탐색해보세요.</p></div><section className="store-app__featured-area"><div className="store-app__section-head"><h2>추천 기술</h2><span>‹　›</span></div><div className="store-app__featured-grid">{featured.map((item) => <button type="button" className="store-app__featured-card" key={item.id} onClick={() => setSelectedId(item.id)}><span className="store-app__featured-icon">{item.icon}</span><strong>{item.name}</strong><small>{item.summary}</small><em>숙련도 {item.level}/5</em></button>)}</div></section><nav className="store-app__tabs">{categories.map((item) => <button type="button" className={category === item ? "is-active" : ""} key={item} onClick={() => setCategory(item)}>{item}</button>)}<select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="정렬"><option value="level">숙련도순</option><option value="since">사용 기간순</option><option value="name">이름순</option></select></nav>{visible.length ? <section className="store-app__section"><div className="store-app__section-head"><h2>{category === "All" ? "모든 기술" : category}</h2><span>{visible.length}개</span></div><div className="store-app__grid">{visible.map((item) => <TechCard item={item} onOpen={setSelectedId} key={item.id} />)}</div></section> : <div className="store-app__empty">일치하는 앱이 없습니다.<button type="button" onClick={() => { setQuery(""); setCategory("All"); }}>필터 초기화</button></div>}</main></div></div>;
}

export default TechStackApp;
