import React from "react";
import aboutMeImage from "../../../images/aboutme.png";
import contactImage from "../../../images/microsoft-outlook.png";
import projectsImage from "../../../images/folder.png";
import terminalImage from "../../../images/microsoft-powershell.png";
import windows11Image from "../../../images/windows-11.png";

const imageSources = {
  about: aboutMeImage,
  contact: contactImage,
  projects: projectsImage,
  terminal: terminalImage,
  start: windows11Image,
};

const paths = {
  start: <><path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" fill="currentColor" stroke="none" /></>,
  about: <><circle cx="12" cy="12" r="8" /><path d="M12 11.2v5.2M12 7.8h.01" /></>,
  career: <><rect x="4" y="6.5" width="16" height="12" rx="2" /><path d="M9 6.5V5.2c0-.7.6-1.2 1.3-1.2h3.4c.7 0 1.3.5 1.3 1.2v1.3M4 11.5h16M10 11.5v1.7h4v-1.7" /></>,
  projects: <><path d="M3.5 7.5h6l1.8 2h9.2v8.8c0 1.2-.8 2.2-2 2.2H5.5c-1.2 0-2-.9-2-2.2z" /><path d="M3.5 7.5V5.7c0-.9.6-1.5 1.5-1.5h4l1.5 1.7h8.5c.9 0 1.5.6 1.5 1.5v2.1" /></>,
  "tech-stack": <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" /></>,
  terminal: <><rect x="3.5" y="5" width="17" height="14" rx="2" /><path d="m7 10 2.5 2L7 14M12 14h5" /></>,
  contact: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7 7.5 5.2L19.5 7" /></>,
};

function AppIcon({ id = "about", size = 24, className = "" }) {
  if (imageSources[id]) {
    return <img className={`app-icon-image app-icon-image--${id} ${className}`} src={imageSources[id]} width={size} height={size} alt="" />;
  }

  return <svg className={`app-icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[id] || paths.about}</svg>;
}

export default AppIcon;
