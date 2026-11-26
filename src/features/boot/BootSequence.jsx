import React, { useEffect, useState } from "react";
import bootMessages from "./bootMessages.js";
import "./boot.css";

const LINE_DELAY = 470;
const STATUS_CHANGE_DELAY = 700;
const LOADING_DELAY = 650;
const READY_DELAY = 900;

function BootSequence({ onComplete }) {
  const [visibleLineCount, setVisibleLineCount] = useState(0);
  const [statusByIndex, setStatusByIndex] = useState(() => bootMessages.map(() => "READY"));
  const [showLoading, setShowLoading] = useState(false);
  const [showReady, setShowReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return undefined;
    }

    const timers = [];
    bootMessages.forEach(([_, finalStatus], index) => {
      const lineAt = LINE_DELAY * (index + 1);
      timers.push(window.setTimeout(() => setVisibleLineCount(index + 1), lineAt));
      if (finalStatus !== "READY") {
        timers.push(window.setTimeout(() => {
          setStatusByIndex((statuses) => statuses.map((status, statusIndex) => statusIndex === index ? finalStatus : status));
        }, lineAt + STATUS_CHANGE_DELAY));
      }
    });
    const allStatusesAt = LINE_DELAY * bootMessages.length;
    const loadingAt = allStatusesAt + LOADING_DELAY;
    const readyAt = loadingAt + READY_DELAY;
    timers.push(window.setTimeout(() => setShowLoading(true), loadingAt));
    timers.push(window.setTimeout(() => setShowReady(true), readyAt));
    timers.push(window.setTimeout(onComplete, readyAt + 1000));
    return () => timers.forEach(window.clearTimeout);
  }, [onComplete]);

  return (
    <main className="boot-screen" aria-label="YUNtfolio boot sequence">
      <section className="boot-terminal" aria-live="polite">
        <p className="boot-command">C:\&gt; BOOT</p>
        <div className="boot-log">
          {bootMessages.slice(0, visibleLineCount).map(([label], index) => (
            <p className="boot-line" key={label}><span>{label}</span><span className="boot-status">{statusByIndex[index]}</span></p>
          ))}
          {showLoading && <p className="boot-loading">Loading YUNtfolio<span className="boot-cursor">_</span></p>}
        </div>
        {showReady && <><p className="boot-ready">SYSTEM READY.</p><p className="boot-command">C:\&gt; START YUNtfolio</p></>}
      </section>
      <button className="boot-skip" onClick={onComplete} type="button" aria-label="Skip boot intro and open desktop">Skip intro <span aria-hidden="true">↗</span></button>
    </main>
  );
}

export default BootSequence;
