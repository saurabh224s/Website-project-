"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX, Sun, Moon } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

const projects = [
  { n:"01", name:"Reunimos™", type:"CODING PROJECT", year:"2024—2026", href:"https://reunimos.cc", tone:"red", title:"A toolkit for the details that matter.", tag:"DESIGN ENGINEERING" },
  { n:"02", name:"Inspire Mono", type:"CODING PROJECT", year:"2025", href:"https://github.com/", tone:"lilac", title:"A type specimen for the curious.", tag:"TYPOGRAPHY" },
  { n:"03", name:"Wasm design utils", type:"CODING PROJECT", year:"2025", href:"https://github.com/", tone:"blue", title:"Small utilities. A wider canvas.", tag:"WEBASSEMBLY" },
  { n:"04", name:"VectorSymbols", type:"CODING PROJECT", year:"2023", href:"https://www.figma.com/", tone:"yellow", title:"A language made from vectors.", tag:"FIGMA PLUGIN" },
  { n:"05", name:"DarkSide", type:"CODING PROJECT", year:"2021", href:"https://www.figma.com/", tone:"dark", title:"A different perspective on the interface.", tag:"EXPERIMENT" },
  { n:"06", name:"aDrive", type:"PRODUCT DESIGN", year:"2020—2022", href:"https://www.alipan.com/", tone:"coral", title:"Making a cloud feel closer.", tag:"ALIBABA" },
  { n:"07", name:"Shore Icon", type:"PRODUCT DESIGN", year:"2022", href:"https://www.figma.com/", tone:"mint", title:"A system of expressive symbols.", tag:"ICON SYSTEM" },
  { n:"08", name:"Teambition", type:"PRODUCT DESIGN", year:"2018—2020", href:"https://www.teambition.com/", tone:"navy", title:"Tools for teams moving together.", tag:"PRODUCT" },
  { n:"09", name:"FoF: See Hear Touch", type:"EVENT / EXHIBITION", year:"2022", href:"https://friends.figma.com/", tone:"pink", title:"An exploration of the senses.", tag:"FRIENDS OF FIGMA" },
  { n:"10", name:"FoF: Design System", type:"EVENT / COMMUNITY", year:"2021", href:"https://friends.figma.com/", tone:"cream", title:"A shared language for making.", tag:"FRIENDS OF FIGMA" }
];

function useClock() {
  const [now,setNow] = useState(new Date());
  useEffect(()=>{ const t=setInterval(()=>setNow(new Date()),1000); return ()=>clearInterval(t); },[]);
  return now;
}

export default function Home() {
  const [dark,setDark] = useState(false);
  const [sound,setSound] = useState(false);
  const [coords,setCoords] = useState({x:0,y:0});
  const [menu,setMenu] = useState(false);
  const now=useClock();
  const { scrollYProgress }=useScroll();
  const helloY=useTransform(scrollYProgress,[0,.3],[0,-110]);
  useEffect(()=>{
    const move=(e:MouseEvent)=>setCoords({x:Math.round(e.clientX),y:Math.round(e.clientY)});
    window.addEventListener("mousemove",move);
    return ()=>window.removeEventListener("mousemove",move);
  },[]);
  const toggleSound=()=>{
    setSound(v=>!v);
    if(!sound && typeof window!=="undefined" && "AudioContext" in window){
      const ctx=new AudioContext(); const osc=ctx.createOscillator(); const gain=ctx.createGain();
      osc.frequency.value=660; gain.gain.setValueAtTime(.025,ctx.currentTime); gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.12);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(); osc.stop(ctx.currentTime+.12);
      osc.onended=()=>ctx.close();
    }
  };
  return <main className={dark?"site dark":"site"}>
    <div className="cursor-arrow" style={{left:coords.x+12,top:coords.y+12}} aria-hidden="true">➤</div>
    <header className="topbar">
      <a className="wordmark" href="#top">HAOQI<span>©</span>2026</a>
      <div className="top-center">DESIGN ENGINEERING / DIGITAL CRAFT</div>
      <nav className={menu?"nav open":"nav"}>
        <a href="#about" onClick={()=>setMenu(false)}>ABOUT<span>↘</span></a>
        <a href="#work" onClick={()=>setMenu(false)}>WORK<span>↘</span></a>
        <a href="#contact" onClick={()=>setMenu(false)}>CONTACT<span>↘</span></a>
      </nav>
      <div className="controls">
        <button onClick={()=>setDark(!dark)} aria-label="Toggle theme"><span className="control-label">THEME</span>{dark?<Moon size={13}/>:<Sun size={13}/>}</button>
        <button onClick={toggleSound} aria-label="Toggle sound"><span className="control-label">SOUND</span>{sound?<Volume2 size={13}/>:<VolumeX size={13}/>}</button>
      </div>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)}>{menu?"CLOSE":"MENU"}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-grid" aria-hidden="true"></div>
      <div className="hero-meta meta-left"><span>INDEPENDENT DESIGNER</span><span>BASED IN THE DIGITAL WORLD</span></div>
      <div className="hero-meta meta-right"><span>LOCAL TIME&nbsp; {now.toLocaleTimeString("en-US",{hour12:false})}</span><span>UTC{-(now.getTimezoneOffset()/60)>=0?"+":""}{-(now.getTimezoneOffset()/60)}</span></div>
      <motion.div className="hello-wrap" style={{y:helloY}}>
        <div className="hello-shadow">hello</div><div className="hello-glass">hello</div>
        <div className="glass-orbit orbit-one"></div><div className="glass-orbit orbit-two"></div>
      </motion.div>
      <div className="hero-bottom">
        <div className="hero-kicker">DESIGNER / BUILDER / THINKER<br/>A PRACTICE IN PROGRESS — EST. 2018</div>
        <h1>I BRING CRAFT<br/>&amp; TASTE TO<br/>DIGITAL WORK<span>↗</span></h1>
        <div className="hero-side">SCROLL TO EXPLORE<br/><span>↓</span></div>
      </div>
      <div className="coordinates"><span>POINTER POSITION</span><span>{String(coords.x).padStart(4,"0")} X&nbsp; {String(coords.y).padStart(4,"0")} Y</span></div>
    </section>

    <section className="intro section-pad" id="about">
      <div className="section-index">01 / A LITTLE CONTEXT</div>
      <div className="intro-content">
        <p className="intro-lead">I’m Haoqi Wen, leading Design Engineering and AI exploration at <span className="redact">■■■■■■</span>, engineering, and AI at scale.</p>
        <p className="intro-copy">Outside work, I build design tools for team efficiency. I explore how to shape AI-era workflows with craft and taste, building the next generation of digital products.</p>
        <div className="intro-foot"><span>THINKING IN SYSTEMS<br/>DESIGNING WITH CARE</span><span>CRAFT × TECHNOLOGY<br/>PURPOSE × CURIOSITY</span></div>
      </div>
    </section>

    <section className="code-projects section-pad">
      <div className="section-index">02 / THINGS I BUILD</div>
      <div className="code-heading"><h2>CODING<br/>PROJECTS<span>↘</span></h2><p>Small tools, experiments and ideas<br/>made useful through code.</p></div>
      <div className="code-list">
        {projects.slice(0,5).map(p=><a href={p.href} target="_blank" rel="noreferrer" className="code-row" key={p.n}>
          <span className="code-num">{p.n}</span><span className="code-name">{p.name}</span><span className="code-type">{p.type}</span><span className="code-year">{p.year}</span><ArrowUpRight size={17}/>
        </a>)}
      </div>
    </section>

    <section className="work section-pad" id="work">
      <div className="section-index">03 / SELECTED WORK</div>
      <div className="work-heading"><h2>MADE WITH<br/>INTENTION<span>✳</span></h2><p>Product, systems and moments<br/>from a continuing practice.</p></div>
      <div className="project-grid">
        {projects.slice(5).map((p,i)=><a href={p.href} target="_blank" rel="noreferrer" className="project-card" key={p.n}>
          <div className={"artwork "+p.tone}>
            <span className="art-index">{p.n} / {p.year}</span>
            {i===0?<><div className="drive-cloud">a</div><div className="drive-ring"></div><div className="art-caption">YOUR FILES<br/>IN MOTION</div></>:i===1?<><div className="shore-symbol">✳</div><div className="art-caption">SHORE<br/>ICON SYSTEM</div></>:i===2?<><div className="team-orb">t</div><div className="team-lines"></div></>:i===3?<><div className="fof-type">SEE<br/>HEAR<br/>TOUCH</div><div className="fof-dot"></div></>:<><div className="system-type">Aa</div><div className="system-grid"></div></>}
            <span className="art-tag">{p.tag}</span>
          </div>
          <div className="project-info"><div><span>{p.type}</span><h3>{p.name}</h3></div><ArrowUpRight size={18}/></div>
          <p className="project-subtitle">{p.title}</p>
        </a>)}
      </div>
    </section>

    <section className="statement section-pad">
      <div className="section-index">04 / THE WHY</div>
      <div className="statement-copy"><span>DESIGN IS A WAY</span><span>TO MAKE SENSE</span><span>OF WHAT'S NEXT.</span></div>
      <p>Innovate with purpose.</p>
    </section>

    <footer className="footer section-pad" id="contact">
      <div className="section-index">05 / YOUR TURN</div>
      <div className="footer-title"><span>LET’S CREATE</span><span>SOMETHING</span><span>EXTRAORDINARY<sup>↗</sup></span></div>
      <a className="email-link" href="mailto:curiosity.wen@gmail.com">curiosity.wen@gmail.com <ArrowUpRight size={20}/></a>
      <div className="footer-bottom"><span>HAOQI©2026<br/>MADE WITH CRAFT & TASTE</span><div className="socials"><a href="https://twitter.com/" target="_blank" rel="noreferrer">TWITTER / X ↗</a><a href="https://www.figma.com/" target="_blank" rel="noreferrer">FIGMA ↗</a><a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB ↗</a></div><span>{now.toLocaleDateString("en-US",{year:"numeric",month:"short",day:"2-digit"})}<br/>LOCAL TIME {now.toLocaleTimeString("en-US",{hour12:false})}</span></div>
    </footer>
  </main>;
}