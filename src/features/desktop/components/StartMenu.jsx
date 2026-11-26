import React from "react";
import AppIcon from "./AppIcon.jsx";

function StartMenu({ apps, onOpen, onOpenProfile }) {
  return (
    <section className="start-menu" aria-label="Start menu">
      <label className="start-menu__search"><span aria-hidden="true">⌕</span><input type="search" placeholder="Search for apps, settings, and documents" aria-label="Search for apps, settings, and documents" /></label>
      <div className="start-menu__heading"><span>Pinned</span><button type="button">All <span aria-hidden="true">›</span></button></div>
      <div className="start-menu__grid">{apps.map((app) => <button type="button" key={app.id} onClick={() => onOpen(app.id)}><AppIcon id={app.id} size={22} />{app.title}</button>)}</div>
      <div className="start-menu__footer">
        <button className="start-menu__profile" type="button" onClick={onOpenProfile}><span className="start-menu__avatar"><AppIcon id="about" size={18} /></span><span>kwon soyun</span></button>
        <div className="start-menu__system"><button type="button" aria-label="Open profile folder">▱</button><button type="button" aria-label="Settings">⚙</button><button type="button" aria-label="Power">⏻</button></div>
      </div>
    </section>
  );
}

export default StartMenu;
