import React, { useState } from "react";
import { desktopApps } from "./desktopApps.js";
import DesktopIcon from "./components/DesktopIcon.jsx";
import StartMenu from "./components/StartMenu.jsx";
import Taskbar from "./components/Taskbar.jsx";
import WindowFrame from "./components/WindowFrame.jsx";
import "./desktop.css";

function Desktop() {
  const [openIds, setOpenIds] = useState(["about"]);
  const [minimizedIds, setMinimizedIds] = useState([]);
  const [activeId, setActiveId] = useState("about");
  const [startOpen, setStartOpen] = useState(false);

  const appFor = (id) => desktopApps.find((app) => app.id === id);
  const openApp = (id) => {
    setOpenIds((ids) => ids.includes(id) ? ids : [...ids, id]);
    setMinimizedIds((ids) => ids.filter((item) => item !== id));
    setActiveId(id);
    setStartOpen(false);
  };
  const closeApp = (id) => {
    setOpenIds((ids) => ids.filter((item) => item !== id));
    if (activeId === id) setActiveId(openIds.find((item) => item !== id) || null);
  };
  const minimizeApp = (id) => {
    setMinimizedIds((ids) => [...new Set([...ids, id])]);
    if (activeId === id) setActiveId(openIds.find((item) => item !== id && !minimizedIds.includes(item)) || null);
  };
  const toggleApp = (id) => {
    if (minimizedIds.includes(id)) {
      setMinimizedIds((ids) => ids.filter((item) => item !== id));
      setActiveId(id);
    } else {
      setActiveId(id);
    }
  };

  return (
    <main className="desktop" aria-label="YUNtfolio desktop">
      <div className="desktop__icons">{desktopApps.filter((app) => app.id !== "about").map((app) => <DesktopIcon key={app.id} app={app} onOpen={openApp} />)}</div>
      <div className="desktop__windows">{openIds.map((id) => { const app = appFor(id); if (minimizedIds.includes(id)) return null; return <WindowFrame key={id} title={app.title} icon={app.id} isActive={activeId === id} onActivate={() => setActiveId(id)} onClose={() => closeApp(id)} onMinimize={() => minimizeApp(id)}><h2>{app.title}</h2><p>{id === "about" ? "Java Backend Developer focused on reliable systems and thoughtful user experiences." : "This application is ready for portfolio content."}</p></WindowFrame>; })}</div>
      {startOpen && <StartMenu apps={desktopApps.filter((app) => app.id !== "about")} onOpen={openApp} onOpenProfile={() => openApp("about")} />}
      <Taskbar openApps={openIds.map(appFor)} activeId={activeId} onAppClick={toggleApp} onStartClick={() => setStartOpen((open) => !open)} startOpen={startOpen} />
    </main>
  );
}

export default Desktop;
