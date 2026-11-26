import React from "react";
import AppIcon from "./AppIcon.jsx";

function DesktopIcon({ app, onOpen }) {
  return (
    <button className="desktop-icon" type="button" onDoubleClick={() => onOpen(app.id)} onKeyDown={(event) => { if (event.key === "Enter") onOpen(app.id); }}>
      <span className={`desktop-icon__glyph desktop-icon__glyph--${app.id}`}><AppIcon id={app.id} size={25} /></span>
      <span>{app.title}</span>
    </button>
  );
}

export default DesktopIcon;
