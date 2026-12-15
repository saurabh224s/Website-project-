"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const codingProjects = [
  { number: "01", name: "Reunimos™", year: "2024—2026", href: "https://reunimos.cc" },
  { number: "02", name: "Inspire Mono", year: "2025" },
  { number: "03", name: "Wasm design utils", year: "2025" },
  { number: "04", name: "VectorSymbols", year: "2023" },
  { number: "05", name: "DarkSide", year: "2021" },
];

const selectedWork = [
  { number: "06", name: "aDrive 阿里云盘", category: "PRODUCT DESIGN", year: "2020—2022", note: "Alibaba" , style: "drive", href: "https://www.alipan.com/" },
  { number: "07", name: "Shore Icon", category: "ICON SYSTEM", year: "2022", note: "Icon design", style: "shore" },
  { number: "08", name: "Teambition", category: "PRODUCT DESIGN", year: "2018—2020", note: "Team collaboration", style: "team", href: "https://www.teambition.com/" },
  { number: "09", name: "FoF: See Hear Touch", category: "EVENT / EXHIBITION", year: "2022", note: "Friends of Figma", style: "senses", href: "https://friends.figma.com/" },
  { number: "10", name: "FoF: Design System", category: "EVENT / COMMUNITY", year: "2021", note: "Friends of Figma", style: "system", href: "https://friends.figma.com/" },
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <>{time || "--:--:--"}</>;
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => setPointer({ x: Math.round(event.clientX), y: Math.round(event.clientY) });
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <main className={dark ? "portfolio theme-dark" : "portfolio"}>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Haoqi home">HAOQI<span>©</span>2026</a>
        <div className="header-descriptor">DESIGN ENGINEERING / DIGITAL CRAFT</div>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>ABOUT <span>↘</span></a>
          <a href="#work" onClick={() => setMenuOpen(false)}>WORK <span>↘</span></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>CONTACT <span>↘</span></a>
        </nav>
        <div className="header-actions">
          <button className="theme-button" onClick={() => setDark(!dark)} aria-label="Toggle color theme">
            <span>THEME</span>{dark ? <Moon size={13} /> : <Sun size={13} />}
          </button>
          <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-topline">
          <div><span>INDEPENDENT DESIGNER</span><span>BASED IN THE DIGITAL WORLD</span></div>
          <div className="hero-time"><span>LOCAL TIME&nbsp; <Clock /></span><span>UTC+08:00</span></div>
        </div>
        <div className="hero-object" aria-hidden="true">
          <div className="object-glow" />
          <div className="object-orbit orbit-a" />
          <div className="object-orbit orbit-b" />
          <div className="hero-hello">hello</div>
        </div>
        <div className="hero-copy">
          <div className="hero-caption">DESIGNER / BUILDER / THINKER<br />A PRACTICE IN PROGRESS — EST. 2018</div>
          <h1>I BRING CRAFT<br />&amp; TASTE TO<br />DIGITAL WORK<span>↗</span></h1>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDown size={17} /></a>
        </div>
        <div className="hero-coordinates"><span>POINTER POSITION</span><span>{String(pointer.x).padStart(4, "0")} X&nbsp;&nbsp; {String(pointer.y).padStart(4, "0")} Y</span></div>
      </section>

      <section className="about-section section-shell" id="about">
        <div className="section-label">01 / A LITTLE CONTEXT</div>
        <div className="about-main">
          <p className="about-lead">I’m Haoqi Wen, leading Design Engineering and AI exploration at <span className="redacted" aria-label="redacted organization">■■■■■■</span>, engineering, and AI at scale.</p>
          <p className="about-detail">Outside work, I build design tools for team efficiency. I explore how to shape AI-era workflows with craft and taste, building the next generation of digital products.</p>
          <p className="about-current">I’m building <a href="https://reunimos.cc" target="_blank" rel="noreferrer">reunimos™ <ArrowUpRight size={16} /></a>, and previously worked on Alibaba <a href="https://www.alipan.com/" target="_blank" rel="noreferrer">aDrive</a>, <a href="https://www.teambition.com/" target="_blank" rel="noreferrer">Teambition</a>, and 100offer.</p>
          <div className="about-foot"><span>THINKING IN SYSTEMS<br />DESIGNING WITH CARE</span><span>CRAFT × TECHNOLOGY<br />PURPOSE × CURIOSITY</span></div>
        </div>
      </section>

      <section className="coding-section section-shell" id="work">
        <div className="section-label">02 / THINGS I BUILD</div>
        <div className="section-heading">
          <h2>CODING<br />PROJECTS<span>↘</span></h2>
          <p>Small tools, experiments and ideas<br />made useful through code.</p>
        </div>
        <div className="project-list">
          {codingProjects.map((project) => {
            const content = <><span className="project-number">{project.number}</span><span className="project-name">{project.name}</span><span className="project-category">CODING PROJECT</span><span className="project-year">{project.year}</span><ArrowUpRight size={17} /></>;
            return project.href ? <a className="project-row" href={project.href} target="_blank" rel="noreferrer" key={project.number}>{content}</a> : <div className="project-row" key={project.number}>{content}</div>;
          })}
        </div>
      </section>

      <section className="selected-section section-shell">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="section-heading selected-heading">
          <h2>MADE WITH<br />INTENTION<span>✳</span></h2>
          <p>Product, systems and moments<br />from a continuing practice.</p>
        </div>
        <div className="selected-grid">
          {selectedWork.map((item) => {
            const card = <><div className={"work-art art-" + item.style}>
              <span className="art-meta">{item.number} / {item.year}</span>
              {item.style === "drive" && <><span className="drive-mark">a</span><span className="drive-loop" /><span className="art-words">YOUR FILES<br />IN MOTION</span></>}
              {item.style === "shore" && <><span className="shore-mark">✳</span><span className="art-words">SHORE<br />ICON SYSTEM</span></>}
              {item.style === "team" && <><span className="team-mark">t</span><span className="team-loop" /></>}
              {item.style === "senses" && <><span className="senses-mark">SEE<br />HEAR<br />TOUCH</span><span className="senses-dot" /></>}
              {item.style === "system" && <><span className="system-mark">Aa</span><span className="system-lines" /></>}
              <span className="art-category">{item.category}</span>
            </div><div className="work-card-title"><div><span>{item.category}</span><h3>{item.name}</h3></div>{item.href && <ArrowUpRight size={18} />}</div><p className="work-note">{item.note}</p></>;
            return item.href ? <a className="work-card" href={item.href} target="_blank" rel="noreferrer" key={item.number}>{card}</a> : <article className="work-card" key={item.number}>{card}</article>;
          })}
        </div>
      </section>

      <section className="purpose-section section-shell">
        <div className="section-label">04 / THE WHY</div>
        <div className="purpose-copy"><span>DESIGN IS A WAY</span><span>TO MAKE SENSE</span><span>OF WHAT’S NEXT.</span></div>
        <p>Innovate with purpose.</p>
      </section>

      <footer className="contact-section section-shell" id="contact">
        <div className="section-label">05 / YOUR TURN</div>
        <div className="contact-title"><span>LET’S CREATE</span><span>SOMETHING</span><span>EXTRAORDINARY<sup>↗</sup></span></div>
        <a className="contact-email" href="mailto:curiosity.wen@gmail.com">curiosity.wen@gmail.com <ArrowUpRight size={20} /></a>
        <div className="footer-bottom">
          <span>HAOQI©2026<br />MADE WITH CRAFT &amp; TASTE</span>
          <div className="social-labels"><span>TWITTER / X</span><span>FIGMA</span><span>GITHUB</span></div>
          <span>LOCAL TIME&nbsp; <Clock /></span>
        </div>
      </footer>
    </main>
  );
}
