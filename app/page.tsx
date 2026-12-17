"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { GlassField } from "./glass-field";

const coding = [
  { id: "01", name: "Reunimos™", year: "2024—2026", href: "https://reunimos.cc" },
  { id: "02", name: "Inspire Mono", year: "2025", href: "https://haoqi.design/inspire_mono" },
  { id: "03", name: "Wasm design utils", year: "2025", href: "https://haoqi.design/wasm_design_utils" },
  { id: "04", name: "VectorSymbols", year: "2023", href: "https://www.figma.com/community/plugin/1255914175202017737/vectorsymbols" },
  { id: "05", name: "DarkSide", year: "2021", href: "https://www.figma.com/community/plugin/986289377230504703/darkside" },
];

const work = [
  { id: "06", name: "aDrive 阿里云盘", year: "2020—2022", kind: "PRODUCT DESIGN", href: "https://haoqi.design/adrive", art: "drive" },
  { id: "07", name: "Shore Icon", year: "2022", kind: "ICON SYSTEM", href: "https://haoqi.design/shore_icon", art: "shore" },
  { id: "08", name: "Teambition", year: "2018—2020", kind: "PRODUCT DESIGN", href: "https://haoqi.design/teambition", art: "team" },
  { id: "09", name: "FoF: See Hear Touch", year: "2022", kind: "EVENT / EXHIBITION", href: "https://friends.figma.com/events/details/figma-shanghai-presents-see-hear-touch/", art: "senses" },
  { id: "10", name: "FoF: Design System", year: "2021", kind: "EVENT / COMMUNITY", href: "https://friends.figma.com/events/details/figma-shanghai-presents-design-system/", art: "system" },
];

function useLocalTime() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Shanghai", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return time;
}

function Sticker({ type }: { type: "flower" | "globe" | "face" | "headphones" }) {
  if (type === "flower") return <svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#f4a52d" stroke="#111" strokeWidth="3"><ellipse cx="50" cy="22" rx="13" ry="22"/><ellipse cx="50" cy="78" rx="13" ry="22"/><ellipse cx="22" cy="50" rx="22" ry="13"/><ellipse cx="78" cy="50" rx="22" ry="13"/><ellipse cx="30" cy="30" rx="13" ry="22" transform="rotate(-45 30 30)"/><ellipse cx="70" cy="70" rx="13" ry="22" transform="rotate(-45 70 70)"/><ellipse cx="70" cy="30" rx="13" ry="22" transform="rotate(45 70 30)"/><ellipse cx="30" cy="70" rx="13" ry="22" transform="rotate(45 30 70)"/><circle cx="50" cy="50" r="13" fill="#111"/></g></svg>;
  if (type === "globe") return <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="#e8f2f2" stroke="#111" strokeWidth="4"/><path d="M14 42 28 33 39 37 42 48 34 54 39 69 28 78 18 64ZM53 13 68 19 73 31 63 38 54 34 47 25ZM57 51 71 44 85 51 78 67 66 77 56 69Z" fill="#7d9e9c" stroke="#111" strokeWidth="3"/><path d="M50 7C31 27 31 72 50 93M50 7C69 27 69 72 50 93M8 50H92" fill="none" stroke="#111" strokeWidth="2"/></svg>;
  if (type === "face") return <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="#f1a2a0" stroke="#111" strokeWidth="4"/><path d="M27 42q7-10 15 0M59 42q7-10 15 0M34 62q16 18 33 0" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round"/><path d="M22 16 10 4M78 16 90 4" stroke="#111" strokeWidth="4" strokeLinecap="round"/></svg>;
  return <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 55V45a32 32 0 0 1 64 0v10" fill="none" stroke="#111" strokeWidth="9"/><rect x="11" y="46" width="20" height="34" rx="9" fill="#f3b43f" stroke="#111" strokeWidth="4"/><rect x="69" y="46" width="20" height="34" rx="9" fill="#f3b43f" stroke="#111" strokeWidth="4"/><path d="M77 81q-8 12-25 8" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round"/></svg>;
}

export default function Home() {
  const [dark, setDark] = useState(false);
  const [sound, setSound] = useState(false);
  const [menu, setMenu] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scroll, setScroll] = useState(0);
  const time = useLocalTime();
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const move = (event: MouseEvent) => setPointer({ x: Math.round(event.clientX), y: Math.round(event.clientY) });
    let lastY = window.scrollY;
    let lastTime = performance.now();
    let velocity = 0;
    let decayFrame = 0;
    const progress = () => {
      const now = performance.now();
      const y = window.scrollY;
      const elapsed = Math.max(1, now - lastTime);
      velocity = Math.min(1, Math.abs(y - lastY) / elapsed / 2);
      document.documentElement.style.setProperty("--scroll-shift", `${(-velocity * 18).toFixed(2)}px`);
      if (decayFrame) cancelAnimationFrame(decayFrame);
      const decay = () => {
        velocity *= 0.82;
        document.documentElement.style.setProperty("--scroll-shift", `${(-velocity * 18).toFixed(2)}px`);
        if (velocity > 0.008) decayFrame = requestAnimationFrame(decay);
        else {
          decayFrame = 0;
          document.documentElement.style.setProperty("--scroll-shift", "0px");
        }
      };
      decayFrame = requestAnimationFrame(decay);
      lastY = y;
      lastTime = now;
      setScroll(y / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    };
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("scroll", progress, { passive: true });
    progress();
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", progress);
      if (decayFrame) cancelAnimationFrame(decayFrame);
      document.documentElement.style.removeProperty("--scroll-shift");
    };
  }, []);

  function toggleSound() {
    const next = !sound;
    setSound(next);
    if (next) {
      const AudioCtor = window.AudioContext;
      if (AudioCtor) {
        audio.current ??= new AudioCtor();
        const oscillator = audio.current.createOscillator();
        const gain = audio.current.createGain();
        oscillator.frequency.value = 520;
        gain.gain.setValueAtTime(0.0001, audio.current.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.018, audio.current.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.current.currentTime + 0.18);
        oscillator.connect(gain); gain.connect(audio.current.destination);
        oscillator.start(); oscillator.stop(audio.current.currentTime + 0.19);
      }
    }
  }

  return <main className={dark ? "site is-dark" : "site"}>
    <header className="header">
      <a className="logo" href="#top">HAOQI<span>©</span>2026</a>
      <span className="header-center">DESIGN ENGINEERING / DIGITAL CRAFT</span>
      <nav className={menu ? "navigation navigation-open" : "navigation"}>
        <a href="#about" onClick={() => setMenu(false)}>ABOUT <i>↘</i></a>
        <a href="#work" onClick={() => setMenu(false)}>WORK <i>↘</i></a>
        <a href="#contact" onClick={() => setMenu(false)}>CONTACT <i>↘</i></a>
      </nav>
      <div className="header-tools">
        <button onClick={() => setDark(v => !v)} aria-label="Toggle theme"><span>THEME</span>{dark ? <Moon size={13}/> : <Sun size={13}/>}</button>
        <button onClick={toggleSound} aria-label="Toggle sound"><span>SOUND</span>{sound ? <Volume2 size={13}/> : <VolumeX size={13}/>}</button>
      </div>
      <button className="menu-button" onClick={() => setMenu(v => !v)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="grid-layer"/>
      <div className="hero-top">
        <div className="identity"><span>DESIGN &amp;</span><span>ENGINEERING</span></div>
        <div className="hero-manifesto">THINKING IN SYSTEMS.<br/>DESIGNING WITH CARE.</div>
        <div className="hero-intro">I’m Haoqi Wen, leading<br/>Design Engineering and AI<br/>exploration at ■■■■■■,<br/>engineering, and AI at scale.<br/>Outside work, I build design<br/>tools for team efficiency.</div>
        <a href="#contact" className="contact-top">CONTACT <ArrowUpRight size={12}/></a>
      </div>
      <div className="sticker sticker-flower"><Sticker type="flower"/></div>
      <div className="sticker sticker-globe"><Sticker type="globe"/></div>
      <div className="sticker sticker-face"><Sticker type="face"/></div>
      <div className="sticker sticker-headphones"><Sticker type="headphones"/></div>
      <div className="hello-stage" aria-hidden="true">
        <GlassField />
        <div className="hello-3d" style={{ transform: `perspective(900px) rotateX(${((pointer.y / 900) - 0.5) * -8}deg) rotateY(${((pointer.x / 1440) - 0.5) * 12}deg) rotate(-8deg) scaleX(1.04)` }}><span>hello</span></div>
      </div>
      <div className="hero-statement">I BRING<br/>CRAFT &amp; TASTE<br/>TO DIGITAL WORK</div>
      <div className="hero-readout"><span>GMT+8&nbsp; CN&nbsp; {time}&nbsp; LOCAL</span><span>{String(pointer.x).padStart(4,"0")} X&nbsp; {String(pointer.y).padStart(4,"0")} Y</span></div>
      <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
    </section>

    <section className="about section-pad" id="about">
      <div className="eyebrow">01 / ABOUT</div>
      <div className="about-body">
        <p className="about-quote">I explore how to shape AI-era workflows with craft and taste, building the next generation of digital products.</p>
        <p className="about-detail">I’m building <a href="https://reunimos.cc" target="_blank" rel="noreferrer">reunimos™ <ArrowUpRight size={14}/></a>, and previously worked on Alibaba <a href="https://www.alipan.com/" target="_blank" rel="noreferrer">aDrive</a>, <a href="https://www.teambition.com/" target="_blank" rel="noreferrer">Teambition</a>, and 100offer.</p>
        <div className="about-meta"><span>DESIGN ENGINEERING<br/>AI EXPLORATION</span><span>CRAFT × TECHNOLOGY<br/>PURPOSE × CURIOSITY</span></div>
      </div>
    </section>

    <section className="coding section-pad" id="work">
      <div className="eyebrow">02 / CODING PROJECTS</div>
      <div className="section-title"><h2>THINGS I<br/>BUILD<span>↘</span></h2><p>Tools, experiments and ideas<br/>made useful through code.</p></div>
      <div className="coding-list">{coding.map(item => item.href ? <a className="coding-row" href={item.href} target="_blank" rel="noreferrer" key={item.id}><span>{item.id}</span><strong>{item.name}</strong><small>CODING PROJECT</small><small>{item.year}</small><ArrowUpRight size={17}/></a> : <div className="coding-row" key={item.id}><span>{item.id}</span><strong>{item.name}</strong><small>CODING PROJECT</small><small>{item.year}</small><i className="no-link">DETAILS NOT LINKED</i></div>)}</div>
    </section>

    <section className="selected section-pad">
      <div className="eyebrow">03 / SELECTED WORK</div>
      <div className="section-title"><h2>MADE WITH<br/>INTENTION<span>✳</span></h2><p>Product, systems and moments<br/>from a continuing practice.</p></div>
      <div className="work-stack">{work.map((item, index) => <article className={"work-item item-" + item.art} key={item.id} style={{ top: `calc(72px + ${index * 18}px)` }}>
        <div className={"poster poster-" + item.art}>
          <span className="poster-index">{item.id} / {item.year}</span>
          {item.art === "drive" && <><div className="drive-shape">a</div><div className="drive-orbit"/><div className="poster-caption">YOUR FILES<br/>IN MOTION</div></>}
          {item.art === "shore" && <><div className="shore-shape">✳</div><div className="poster-caption">SHORE<br/>ICON SYSTEM</div></>}
          {item.art === "team" && <><div className="team-shape">t</div><div className="team-orbit"/></>}
          {item.art === "senses" && <><div className="senses-shape">SEE<br/>HEAR<br/>TOUCH</div><div className="senses-sun"/></>}
          {item.art === "system" && <><div className="system-shape">Aa</div><div className="system-grid"/></>}
          <span className="poster-kind">{item.kind}</span>
        </div>
        <div className="work-info"><div><small>{item.kind} / {item.year}</small><h3>{item.name}</h3></div>{item.href ? <a href={item.href} target="_blank" rel="noreferrer" aria-label={"Open " + item.name}><ArrowUpRight/></a> : <span className="work-no-link">REFERENCE</span>}</div>
      </article>)}</div>
    </section>

    <section className="purpose section-pad">
      <div className="eyebrow">04 / THE WHY</div>
      <div className="purpose-line"><span>INNOVATE</span><span>WITH</span><span>PURPOSE.</span></div>
    </section>

    <footer className="footer section-pad" id="contact">
      <div className="eyebrow">05 / CONTACT</div>
      <div className="footer-heading"><span>LET’S CREATE</span><span>SOMETHING</span><span>EXTRAORDINARY<sup>↗</sup></span></div>
      <a className="email" href="mailto:curiosity.wen@gmail.com">curiosity.wen@gmail.com <ArrowUpRight/></a>
      <nav className="footer-links" aria-label="Social links"><a href="https://twitter.com/wenhaoqi" target="_blank" rel="noreferrer">TWITTER / X <ArrowUpRight size={13}/></a><a href="https://www.figma.com/@wenhaoqi" target="_blank" rel="noreferrer">FIGMA <ArrowUpRight size={13}/></a><a href="https://github.com/wenhaoqiasd" target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13}/></a></nav>
      <div className="footer-base"><span>HAOQI©2026<br/>MADE WITH CRAFT &amp; TASTE</span><span>THINKING IN SYSTEMS.<br/>DESIGNING WITH CARE.</span><span>GMT+8 / CN<br/>LOCAL TIME {time}</span></div>
    </footer>
    <div className="scroll-progress" style={{ transform: `scaleX(${scroll})` }}/><div className="custom-cursor" style={{ left: pointer.x, top: pointer.y }} aria-hidden="true"/>
  </main>;
}
