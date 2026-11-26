import React from "react";
import AppIcon from "./AppIcon.jsx";

function Taskbar({ openApps, activeId, onAppClick, onStartClick, startOpen }) {
  return (
    <footer className="taskbar">
      <button className={`start-button${startOpen ? " is-active" : ""}`} type="button" aria-label="Open Start menu" aria-expanded={startOpen} onClick={onStartClick}>
        <span className="start-button__mark" aria-hidden="true"><AppIcon id="start" size={24} /></span>
      </button>
      <div className="taskbar__apps">
        {openApps.map((app) => <button className={`taskbar__app${activeId === app.id ? " is-active" : ""}`} type="button" key={app.id} title={app.title} aria-label={app.title} onClick={() => onAppClick(app.id)}><AppIcon id={app.id} size={20} /></button>)}
      </div>
      <div className="system-tray"><span>Wi-Fi</span><span>🔊</span><time>{new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time></div>
    </footer>
  );
}

export default Taskbar;
