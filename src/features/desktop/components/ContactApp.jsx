import React, { useState } from "react";
import emailIcon from "../../../images/email.png";
import githubIcon from "../../../images/github.png";
import blogIcon from "../../../images/blog.png";

const messages = [
  { id: "email", icon: emailIcon, sender: "Email", subject: "soyun.kwon613@gmail.com", preview: "프로젝트와 협업에 관한 문의를 보내주세요.", time: "10:32 AM", body: "안녕하세요, Soyun입니다.\n\n프로젝트와 협업에 관한 문의는 아래 이메일 주소로 보내주세요.\n\nsoyun.kwon613@gmail.com\n\n감사합니다." },
  { id: "github", icon: githubIcon, sender: "GitHub", subject: "https://github.com/kwnsyn", preview: "소스 코드와 개발 기록을 확인해보세요.", time: "Yesterday", body: "YUNtfolio의 소스 코드와 개발 기록을 확인할 수 있습니다.\n\nhttps://github.com/kwnsyn" },
  { id: "blog", icon: blogIcon, sender: "Tistory", subject: "https://hello-yuniverse.tistory.com/", preview: "개발 과정과 배운 내용을 정리하고 있습니다.", time: "Mon", body: "개발 과정과 배운 내용은 Tistory 블로그에서 확인할 수 있습니다.\n\nhttps://hello-yuniverse.tistory.com/" },
];

function ContactApp() {
  const [selectedId, setSelectedId] = useState("email");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(() => typeof window === "undefined" || !window.matchMedia("(max-width: 640px)").matches);
  const [mobileReadingOpen, setMobileReadingOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const selected = messages.find((message) => message.id === selectedId) ?? messages[0];
  const copyEmail = async () => { try { await navigator.clipboard.writeText("soyun.kwon613@gmail.com"); setCopiedEmail(true); window.setTimeout(() => setCopiedEmail(false), 1400); } catch { /* Clipboard unavailable. */ } };
  return <div className={`contact-app outlook-app${mobileMenuOpen ? " is-mobile-menu-open" : ""}${mobileReadingOpen ? " is-mobile-reading-open" : ""}`}>
    <header className="outlook-app__topbar"><div className="outlook-app__brand"><img src={emailIcon} alt="" /><span>Outlook</span></div><label className="outlook-app__search"><span>⌕</span><input placeholder="Search" aria-label="Search" /></label><div className="outlook-app__top-actions"><button type="button">♧</button><button type="button">♡</button><button type="button">⚙</button><button type="button">−</button><button type="button">□</button><button type="button">×</button></div></header>
    <div className="outlook-app__toolbar"><button type="button" className="outlook-app__menu" aria-label="Toggle folders" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>☰</button><button type="button" className="is-selected">Home</button><button type="button">View</button><button type="button">Help</button><span></span><strong>kwon soyun</strong></div>
    <div className="outlook-app__workspace"><nav className="outlook-app__rail"><button type="button" className="is-active">✉</button><button type="button">▦</button><button type="button">♧</button><button type="button">✓</button><button type="button">▣</button></nav>
      <aside className="outlook-app__folders"><h3 className="outlook-app__account">YUNtfolio@gmail.com</h3><button type="button" className="folder is-selected">▢ <span>Inbox</span><b>3</b></button><button type="button" className="folder">◇ <span>Drafts</span></button><button type="button" className="folder">➤ <span>Sent Items</span></button><button type="button" className="folder">♧ <span>Deleted Items</span></button><button type="button" className="outlook-app__add">＋ Add account</button></aside>
      <section className="outlook-app__list"><div className="outlook-app__list-tabs"><button type="button" className="is-selected">Focused</button><button type="button">Other</button><span>□　≡</span></div><div className="outlook-app__section-label">⌄　Pinned</div>{messages.map((message) => <button type="button" className={`outlook-app__message${selectedId === message.id ? " is-selected" : ""}`} key={message.id} onClick={() => { setSelectedId(message.id); setMobileReadingOpen(true); }}><img src={message.icon} alt="" /><div><strong>{message.sender}</strong><b>{message.subject}</b><p>{message.preview}</p></div><time>{message.time}</time></button>)}</section>
      <article className="outlook-app__reading"><div className="outlook-app__reading-actions"><button type="button" className="outlook-app__mobile-back" onClick={() => setMobileReadingOpen(false)}>‹　Back</button><button type="button" className="outlook-app__send">➤　Send</button><button type="button">↶</button><button type="button">♧</button><button type="button">⌫</button></div><div className="outlook-app__recipient">From: <strong>YUNtfolio@gmail.com</strong><span>⌄</span></div><h2>{selected.subject}</h2><div className="outlook-app__sender"><img src={selected.icon} alt="" /><div><strong>{selected.sender}</strong><small>to me　·　Today</small></div></div><div className="outlook-app__body-copy">{selected.body.split("\n").map((line, index) => { const isEmail = line === "soyun.kwon613@gmail.com"; const isLink = line.startsWith("https://"); return <p key={`${selected.id}-${index}`}>{isEmail ? <><span>{line}</span><button type="button" className="outlook-app__copy" onClick={copyEmail}>Copy</button>{copiedEmail && <small className="outlook-app__copied">Copied</small>}</> : isLink ? <a className="outlook-app__body-link" href={line} target="_blank" rel="noreferrer">{line}</a> : line || " "}</p>; })}</div></article>
    </div>
  </div>;
}

export default ContactApp;
