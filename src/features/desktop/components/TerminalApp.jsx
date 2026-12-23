import React, { useRef, useState } from "react";

const commands = ["help", "whoami", "skills", "projects", "contact", "start", "github", "blog", "clear"];
const commandDescriptions = {
  help: "사용 가능한 명령어를 표시합니다.",
  whoami: "사용자 및 소개 정보를 표시합니다.",
  skills: "기술 스택을 표 형식으로 표시합니다.",
  projects: "프로젝트 목록을 표시합니다.",
  contact: "이메일, GitHub, 블로그 주소를 표시합니다.",
  start: "다른 포트폴리오 앱을 엽니다. (start projects)",
  github: "GitHub 페이지를 새 탭으로 엽니다.",
  blog: "Tistory 블로그를 새 탭으로 엽니다.",
  clear: "터미널 출력 내용을 지웁니다.",
};
const initialLines = [
  { text: " _   _      _ _       ", type: "logo" },
  { text: "| | | | ___| | | ___  ", type: "logo" },
  { text: "| |_| |/ _ \\ | |/ _ \\ ", type: "logo" },
  { text: "|  _  |  __/ | | (_) |", type: "logo" },
  { text: "|_| |_|\\___|_|_|\\___/ ", type: "logo" },
  { text: "", type: "normal" },
  { text: "YUNtfolio PowerShell 1.0", type: "normal" },
  { text: "Type 'help' to see available commands.", type: "normal" },
];

const skillsTable = [
  "Name          Category   Level        Experience",
  "----          --------   -----        ----------",
  "Java          Backend    █████████░   3.0y",
  "Spring Boot   Backend    ████████░░   2.5y",
  "React         Frontend   ██████░░░░   1.5y",
  "MySQL         Database   ███████░░░   2.0y",
  "Git           Tool       ████████░░   3.0y",
];

function TerminalApp({ onStartApp }) {
  const [lines, setLines] = useState(initialLines);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const screenRef = useRef(null);

  const append = (items) => { items.forEach((item, index) => { window.setTimeout(() => setLines((current) => [...current, typeof item === "string" ? { text: item, type: "normal" } : item]), index * 40); }); };
  const runCommand = async (raw) => {
    const commandLine = raw.trim();
    if (!commandLine) return;
    setHistory((current) => [...current, commandLine]);
    setHistoryIndex(-1);
    append([{ text: `PS C:\\Users\\soyun> ${commandLine}`, type: "prompt" }]);
    const [command, ...args] = commandLine.toLowerCase().split(/\s+/);
    if (command === "clear") { setLines([]); return; }
    if (command === "help") { append(["Available commands:", "", ...commands.map((item) => `  ${item.padEnd(10)} ${commandDescriptions[item]}`)]); return; }
    if (command === "whoami") { append(["kwon soyun", "Java Backend Developer focused on reliable systems and thoughtful user experiences."]); return; }
    if (command === "skills") { append(["", ...skillsTable]); return; }
    if (command === "projects") { append(["", "Name          Type          Status", "----          ----          ------", "YUNtfolio     Portfolio OS  Active"]); return; }
    if (command === "contact") { append(["Email : soyun.kwon613@gmail.com", "GitHub: https://github.com/kwnsyn", "Blog  : https://hello-yuniverse.tistory.com/"]); return; }
    if (command === "github" || command === "blog") { append([{ text: command === "github" ? "Opening GitHub..." : "Opening Tistory...", type: "success" }]); window.open(command === "github" ? "https://github.com/kwnsyn" : "https://hello-yuniverse.tistory.com/", "_blank", "noopener,noreferrer"); return; }
    if (command === "start") {
      const target = args[0];
      const targets = { projects: "projects", outlook: "contact", contact: "contact", career: "career", "tech-stack": "tech-stack", tech: "tech-stack" };
      if (targets[target]) { append([{ text: `Starting ${target}...`, type: "success" }]); onStartApp?.(targets[target]); return; }
    }
    const suggestion = commands.find((item) => item.startsWith(command.slice(0, 2)) && item !== command);
    append([{ text: `The term '${commandLine}' is not recognized as the name of a cmdlet, function, script file, or operable program.`, type: "error" }, ...(suggestion ? [{ text: `Did you mean '${suggestion}'?`, type: "error" }] : [])]);
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter") { runCommand(input); setInput(""); }
    if (event.key === "Tab") { event.preventDefault(); const match = commands.find((command) => command.startsWith(input.toLowerCase())); if (match) setInput(match); }
    if (event.key === "ArrowUp") { event.preventDefault(); setHistoryIndex((index) => { const next = Math.max(0, index < 0 ? history.length - 1 : index - 1); setInput(history[next] || ""); return next; }); }
    if (event.key === "ArrowDown") { event.preventDefault(); setHistoryIndex((index) => { const next = Math.min(history.length, index + 1); setInput(history[next] || ""); return next; }); }
  };
  return <div className="terminal-app" onClick={() => inputRef.current?.focus()}><div className="terminal-app__screen" ref={screenRef}>{lines.map((line, index) => <div key={`${index}-${line.text}`} className={`terminal-app__line terminal-app__line--${line.type}`}>{line.text || " "}</div>)}<div className="terminal-app__prompt"><span>PS C:\Users\soyun&gt;</span><input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKeyDown} aria-label="PowerShell command input" autoFocus /></div></div></div>;
}

export default TerminalApp;
