import React, { useRef, useState } from "react";
import AppIcon from "./AppIcon.jsx";

function WindowFrame({ title, icon, isActive, onActivate, onClose, onMinimize, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const dragRef = useRef(null);
  const handlePointerDown = (event) => {
    if (event.target.closest("button")) return;
    onActivate();
    dragRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: position.x, originY: position.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setPosition({ x: drag.originX + event.clientX - drag.startX, y: drag.originY + event.clientY - drag.startY });
  };
  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    event.currentTarget.releasePointerCapture(event.pointerId);
  };
  return (
    <section className={`app-window${isActive ? " is-active" : " is-inactive"}`} role="dialog" aria-label={`${title} window`} onMouseDown={onActivate} style={{ transform: `translate(calc(-50% + ${position.x}px), ${position.y}px)` }}>
      <header className="app-window__bar" onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp}>
        <span className="app-window__title"><AppIcon id={icon} size={17} />{title}</span>
        <div className="app-window__controls">
          <button type="button" aria-label={`Minimize ${title}`} onClick={onMinimize}>−</button>
          <button type="button" aria-label={`Close ${title}`} onClick={onClose}>×</button>
        </div>
      </header>
      <div className="app-window__content">{children}</div>
    </section>
  );
}

export default WindowFrame;
