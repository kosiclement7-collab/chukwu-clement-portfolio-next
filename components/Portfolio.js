"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const base = "https://raw.githubusercontent.com/kosiclement7-collab/kosiclement7-collab.github.io/main/";
const projects = [
 {title:"Sales Dashboard",type:"Data Analytics",tools:"Excel",image:"excel-dashboard.jpg",description:"An Excel dashboard designed to analyse sales performance, revenue, products and business trends.",links:[["View workbook","https://1drv.ms/x/c/ef7c90b6be4537af/IQAySVTpl6BiT5c_KVGmx37HAWshQVceRJx692VkHZ5F2Wg?e=anMk2e&nav=MTVfezAwMDAwMDAwLTAwMDEtMDAwMC0wMzAwLTAwMDAwMDAwMDAwMH0"]]},
 {title:"SQL Data Analysis",type:"Data Analytics",tools:"SQL · SQLite",image:"sql-analysis.jpg",description:"A database analysis project exploring customer, sales and business data to generate useful insights.",links:[["Project page","https://kosiclement7-collab.github.io/sql-project.html"],["GitHub repository","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io"]]},
 {title:"DataPro Analytics Dashboard",type:"Web Development",tools:"HTML · CSS · JavaScript · Chart.js",image:"datapro-dashboard.jpg",description:"An interactive analytics dashboard featuring CSV import, dynamic KPIs, interactive charts, filtering and drill-down analysis.",links:[["Live dashboard","https://kosiclement7-collab.github.io/datapro-analytics-dashboard/"]]},
 {title:"Portfolio Backend API",type:"Web Development",tools:"Node.js · Express · REST API",image:"backend-api.jpg",description:"A Node.js and Express backend API powering the portfolio contact form and supporting backend integrations.",links:[["View API","https://chukwu-clement-portfolio-api.onrender.com"]]},
 {title:"Nigeria Inflation & Cost-of-Living Analysis",type:"Data Analytics",tools:"Excel · OneDrive",image:"inflation-dashboard.jpg",description:"Analysis of essential goods and services prices in Nigeria from January to July 2026, including monthly averages and price movements.",links:[["View analysis","https://1drv.ms/x/c/ef7c90b6be4537af/IQD8gZ_IEU7-R60SkSwKvn0HAVr5YBNyCQbOSRQh6b4Qs8s?e=eNtxe1"]]},
 {title:"Personal & Business Dashboard App",type:"Full-Stack",tools:"Node.js · Express · PostgreSQL · JWT",image:"dashboard-app.jpg",description:"A multi-user application for tracking personal finances and business performance, with secure authentication and PostgreSQL-backed dashboards.",links:[["Live application","https://kosiclement7-collab.github.io/dashboard-app/"],["Source code","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io/tree/main/dashboard-app"]]},
 {title:"Loan Portfolio Analysis & Risk Dashboard",type:"Data Analytics",tools:"SQL · SQLite · Excel",image:"loan-portfolio-dashboard.jpg",description:"A loan portfolio analysis with 24 SQL queries, repayment and default KPIs, outstanding balances, monthly trends and customer risk analysis.",links:[["View dashboard","https://1drv.ms/x/c/ef7c90b6be4537af/IQCFrGgK2c4yQZKJuWMvNinCASK5llNrz6FNcI__L45PVAk?e=jP6kVh&nav=MTVfezAwMDAwMDAwLTAwMDEtMDAwMC0wNjAwLTAwMDAwMDAwMDAwMH0"],["View SQL analysis","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io/blob/main/Loan_Portfolio_Analysis.sql"]]},
 {title:"Lendly",type:"Full-Stack",tools:"Base44 · Fintech",image:"lendflow-dashboard.jpg",description:"A fintech loan wallet application for tracking loan disbursements, repayments, collections and portfolio risk.",links:[["Live application","https://adorable-lend-flow-core.base44.app"]]},
 {title:"Integrated Three-Statement Financial Model",type:"Financial Modelling",tools:"Excel · Financial Modelling",image:"financial-model-dashboard.jpg",description:"An integrated Income Statement, Balance Sheet and Cash Flow model with historical financials, projections, DCF valuation and scenario analysis.",links:[["View financial model","https://1drv.ms/x/c/ef7c90b6be4537af/IQBWgRhx0frqQoLo-4gidQ60AUOrCzEUsFoqxdEkVjLH-uI?e=KyMgV1"]]},
 {title:"Nigeria Energy Intelligence Platform (NEIP)",type:"Full-Stack",tools:"React · Node.js · Supabase · PostgreSQL · PostGIS · Leaflet",image:"",description:"A solo-developed full-stack energy intelligence prototype with a Nigeria map, state-level indicators, dashboards, data exploration and administrator CSV uploads. The separate official team version is in development. Demonstration datasets are not official energy statistics.",links:[["Live project","https://kosiclement7-collab.github.io/neip-energy-intelligence/"],["Frontend source","https://github.com/kosiclement7-collab/neip-energy-intelligence"],["Backend source","https://github.com/kosiclement7-collab/neip-backend"]]}
];
const caseStudySlugs = {
 "Sales Dashboard":"sales-dashboard",
 "SQL Data Analysis":"sql-analysis",
 "DataPro Analytics Dashboard":"datapro-dashboard",
 "Portfolio Backend API":"portfolio-backend-api",
 "Nigeria Inflation & Cost-of-Living Analysis":"inflation-analysis",
 "Personal & Business Dashboard App":"business-dashboard",
 "Loan Portfolio Analysis & Risk Dashboard":"loan-portfolio",
 "Lendly":"lendly",
 "Integrated Three-Statement Financial Model":"financial-model",
 "Nigeria Energy Intelligence Platform (NEIP)":"neip"
};
const skills = [
 ["Analytics","Excel","SQL","Power BI","Python","Data visualisation","Data quality"],
 ["Software Development","JavaScript","React","Vue","Node.js","Express.js","REST APIs"],
 ["Data & Cloud","PostgreSQL","Supabase","PostGIS","Authentication","Git & GitHub"],
 ["Finance & Delivery","Financial modelling","Three-statement models","DCF","Project management"]
];
const filters = ["All","Data Analytics","Financial Modelling","Full-Stack","Web Development"];

const skillIcons = {
 "Excel":"https://api.iconify.design/mdi/microsoft-excel.svg?color=%23217346",
 "SQL":"https://api.iconify.design/mdi/database-search.svg?color=%234169E1",
 "Power BI":"https://api.iconify.design/simple-icons/powerbi.svg?color=%23F2C811",
 "Python":"https://cdn.simpleicons.org/python/3776AB",
 "Data visualisation":"https://api.iconify.design/mdi/chart-box-outline.svg?color=%230D9488",
 "Data quality":"https://api.iconify.design/mdi/clipboard-check-outline.svg?color=%23D97706",
 "JavaScript":"https://cdn.simpleicons.org/javascript/F7DF1E",
 "React":"https://cdn.simpleicons.org/react/61DAFB",
 "Vue":"https://cdn.simpleicons.org/vuedotjs/4FC08D",
 "Node.js":"https://cdn.simpleicons.org/nodedotjs/339933",
 "Express.js":"https://cdn.simpleicons.org/express/222222",
 "REST APIs":"https://api.iconify.design/mdi/api.svg?color=%237C3AED",
 "PostgreSQL":"https://cdn.simpleicons.org/postgresql/4169E1",
 "Supabase":"https://cdn.simpleicons.org/supabase/3FCF8E",
 "PostGIS":"https://api.iconify.design/mdi/map-marker-radius.svg?color=%23336791",
 "Authentication":"https://api.iconify.design/mdi/shield-lock-outline.svg?color=%230F766E",
 "Git & GitHub":"https://cdn.simpleicons.org/github/181717",
 "Financial modelling":"https://api.iconify.design/mdi/finance.svg?color=%2316A34A",
 "Three-statement models":"https://api.iconify.design/mdi/file-chart-outline.svg?color=%2316A34A",
 "DCF":"https://api.iconify.design/mdi/chart-timeline-variant.svg?color=%2316A34A",
 "Project management":"https://api.iconify.design/mdi/clipboard-list-outline.svg?color=%237C3AED"
};
function SkillTag({name}) {
 const [iconFailed,setIconFailed] = useState(false);
 const fallback = name === "Excel" ? "XLS" : name === "Power BI" ? "PBI" : "•";
 return <span className="skill-tag">
  {iconFailed ? <span className="skill-icon-fallback" aria-hidden="true">{fallback}</span> : <img src={skillIcons[name]} alt="" aria-hidden="true" loading="lazy" onError={()=>setIconFailed(true)}/>}
  <span>{name}</span>
 </span>;
}


function SectionTitle({eyebrow,title,desc}) {
 return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{desc && <p>{desc}</p>}</div>;
}
export default function Portfolio() {
 const [menuOpen,setMenuOpen] = useState(false);
 const [filter,setFilter] = useState("All");
 const [selected,setSelected] = useState(null);
 const [previewOpen,setPreviewOpen] = useState(false);
 const [form,setForm] = useState({name:"",email:"",message:""});
 const [status,setStatus] = useState("");
 const [sending,setSending] = useState(false);
 const [scrollProgress,setScrollProgress] = useState(0);
 useEffect(()=>{const update=()=>{const root=document.documentElement;const max=root.scrollHeight-root.clientHeight;setScrollProgress(max>0?window.scrollY/max:0)};update();window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);return()=>{window.removeEventListener("scroll",update);window.removeEventListener("resize",update)}},[]);
 const shown = filter === "All" ? projects : projects.filter(p=>p.type===filter);
 async function submit(e) {
  e.preventDefault(); setStatus(""); setSending(true);
  try {
   const endpoint = process.env.NEXT_PUBLIC_CONTACT_API || "https://chukwu-clement-portfolio-api.onrender.com/api/contact";
   const response = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
   const data = await response.json().catch(()=>({}));
   if (!response.ok || !data.success) throw new Error(data.message || "Unable to send your message. Please try again.");
   setStatus("Thank you. Your message has been sent successfully."); setForm({name:"",email:"",message:""});
  } catch(err) { setStatus(err.message || "Unable to connect to the server. Please try again later."); }
  finally { setSending(false); }
 }
 const closeMenu=()=>setMenuOpen(false);
 useEffect(()=>{if(!selected)return;const onKeyDown=(event)=>{if(event.key==="Escape"){setSelected(null);setPreviewOpen(false)}};window.addEventListener("keydown",onKeyDown);return()=>window.removeEventListener("keydown",onKeyDown)},[selected]);
 const previewUrls={"DataPro Analytics Dashboard":"https://kosiclement7-collab.github.io/datapro-analytics-dashboard/","Personal & Business Dashboard App":"https://kosiclement7-collab.github.io/dashboard-app/","Lendly":"https://adorable-lend-flow-core.base44.app","Nigeria Energy Intelligence Platform (NEIP)":"https://kosiclement7-collab.github.io/neip-energy-intelligence/"};
 return <main id="main-content"><a className="skip-link" href="#about">Skip to main content</a>
  <div className="scroll-progress" aria-hidden="true"><span style={{transform:"scaleX("+scrollProgress+")"}}/></div>
  <div className="dashboard-wallpaper" aria-hidden="true"><div className="wallpaper-grid"/><div className="wallpaper-scan"/><div className="wallpaper-orbit orbit-one"/><div className="wallpaper-orbit orbit-two"/><div className="wallpaper-bars">{[28,46,35,62,42,78,54,88,66,96,58,74].map((h,i)=><i key={i} style={{"--bar-height":h+"%"}}/>)}</div><span className="wallpaper-label label-one">LIVE DATA / 01</span><span className="wallpaper-label label-two">SYSTEM MONITOR</span></div>
  <header className="site-header">
   <a className="brand" href="#home"><span className="brand-mark">CC</span><span>CHUKWU CLEMENT</span></a>
   <button type="button" className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen?"✕":"☰"}</button>
   <nav id="primary-navigation" aria-label="Primary navigation" className={menuOpen?"nav-links open":"nav-links"}>
    {["About","Skills","Services","Projects","Contact"].map(x=><a key={x} href={"#"+x.toLowerCase()} onClick={closeMenu}>{x}</a>)}
    <ThemeToggle/>
   </nav>
  </header>

  <section className="hero page-wrap" id="home">
   <div className="hero-gridline" aria-hidden="true"/>
   <div className="hero-copy">
    <p className="eyebrow">DATA ANALYTICS <span>·</span> SOFTWARE DEVELOPMENT <span>·</span> FINANCIAL MODELLING</p>
    <p className="hero-kicker">BUILDING WITH DATA. THINKING IN SYSTEMS.</p>
    <motion.div className="hero-orbit-label" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} transition={{delay:.8,duration:.7}}><span>OPEN TO FULL-TIME · CONTRACT · FREELANCE</span><i/></motion.div>
    <h1>Chukwu<br/><em>Clement</em></h1>
    <div className="hero-bottom">
     <p className="hero-intro">I analyse data and build software — from responsive web applications and backend APIs to data-driven tools that solve practical business problems.</p>
     <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span>↗</span></a><a className="button button-outline" href="#contact">Let’s work together</a><a className="button button-outline" href="https://kosiclement7-collab.github.io/Chukwu_Clement_Super_CV.docx" target="_blank" rel="noreferrer">Download CV ↓</a></div>
    </div>
    <div className="hero-scroll-cue"><span>SCROLL TO EXPLORE</span><i/></div>
    <div className="hero-meta"><span><i className="status-dot"/> Open to opportunities</span><span>Nigeria · Open to remote work</span><a href="mailto:kosiclement7@gmail.com">kosiclement7@gmail.com ↗</a></div>
   </div>
   <div className="hero-image-wrap"><div className="profile-frame"><img src={base+"profile.jpg"} alt="Chukwu Clement" className="profile-photo"/></div><div className="floating-tech-tags"><motion.span className="float-tag float-tag-one" animate={{y:[0,-5,0]}} transition={{duration:5,repeat:Infinity,ease:"easeInOut"}}>SQL · ANALYTICS</motion.span><motion.span className="float-tag float-tag-two" animate={{y:[0,5,0]}} transition={{duration:6,repeat:Infinity,ease:"easeInOut"}}>REACT · NODE.JS</motion.span><motion.span className="float-tag float-tag-three" animate={{y:[0,-4,0]}} transition={{duration:4.5,repeat:Infinity,ease:"easeInOut"}}>FINANCIAL MODELLING</motion.span><motion.div className="float-orbit-card" animate={{y:[0,-4,0]}} transition={{duration:5.5,repeat:Infinity,ease:"easeInOut"}}><i/><span>BUILDING<br/>WHAT MATTERS</span><b>CC / 01</b></motion.div></div><div className="image-note">DATA × TECHNOLOGY<br/>PRACTICAL SOLUTIONS</div></div>
  </section>

  <section className="about-section page-wrap section-pad" id="about">
   <SectionTitle eyebrow="01 / ABOUT" title="A little about how I work." desc="A quantitative foundation, a practical approach to technology, and a focus on solving meaningful problems."/>
   <div className="about-grid"><div><h3>Turning complexity into clarity.</h3><p>I am a Mathematics graduate from Lagos State University (LASU), with practical project experience in data analytics, financial modelling, business intelligence and web development.</p><p>My work combines quantitative reasoning, SQL analysis, dashboard development, financial modelling and full-stack application development. I enjoy transforming complex information into useful insights and building technology solutions that address real-world challenges.</p></div><aside className="facts-card"><div><span>EDUCATION</span><strong>B.Sc. Mathematics</strong><small>Lagos State University (LASU)</small></div><div><span>FOCUS</span><strong>Analytics · Finance · Engineering</strong></div><div><span>CERTIFICATION</span><strong>Certificate in Project Management</strong></div></aside></div>
  </section>

  <section className="skills-section section-pad" id="skills"><div className="page-wrap"><SectionTitle eyebrow="02 / CAPABILITIES" title="Tools for thoughtful work." desc="Technical skills and tools used across analytics, financial modelling, business intelligence and application development."/><div className="skills-grid">{skills.map(([group,...items])=><article className="skill-card" key={group}><span className="skill-index">{group}</span><div className="skill-tags">{items.map(s=><SkillTag key={s} name={s}/>)}</div></article>)}</div><div className="cert-strip"><span>PROFESSIONAL DEVELOPMENT</span><strong>Certificate in Project Management</strong></div></div></section>

  <section className="services-section section-pad" id="services"><div className="page-wrap"><SectionTitle eyebrow="03 / WHAT I DO" title="Analysis, software and financial solutions." desc="Practical support for teams that need clearer information, better financial decisions or useful digital products."/><div className="services-grid"><article className="service-card"><span>01</span><h3>Data analytics & business intelligence</h3><p>SQL analysis, KPI reporting, data cleaning and interactive dashboards that help teams understand performance.</p><small>SQL · Excel · Dashboards · Reporting</small></article><article className="service-card"><span>02</span><h3>Full-stack web development</h3><p>Design and development of responsive web applications, frontend interfaces, backend APIs, database integrations and secure authentication.</p><small>React · Vue · Node.js · PostgreSQL</small></article><article className="service-card"><span>03</span><h3>Financial modelling</h3><p>Integrated financial statements, forecasting, DCF valuation and scenario analysis to support planning and evaluation.</p><small>Excel · Three-statement models · DCF</small></article></div></div></section>

  <section className="projects-section page-wrap section-pad" id="projects">
   <SectionTitle eyebrow="04 / SELECTED WORK" title="Projects built to be useful." desc="Explore practical software development, data analytics and financial modelling projects, including live applications, dashboards and implementation details."/>
   <div className="filter-row" aria-label="Filter projects">{filters.map(f=><button type="button" key={f} className={filter===f?"filter active":"filter"} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
   <div className="projects-grid">{shown.map((p,i)=><motion.article layout key={p.title} className="project-card" initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.35,delay:i*.035}}>
    <button className="project-visual" onClick={()=>setSelected(p)} aria-label={"View details for "+p.title}>
     {p.title==="Integrated Three-Statement Financial Model" ? <div className="financial-art"><div className="financial-art-top"><span>FINANCIAL MODEL</span><b>2023—2030</b></div><div className="financial-art-title">Three statements.<br/><em>One connected model.</em></div><div className="financial-art-chart"><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="financial-art-bottom"><span>INCOME STATEMENT</span><span>BALANCE SHEET</span><span>CASH FLOW</span></div></div> : p.image ? <img src={base+p.image} alt={p.title+" preview"}/> : <div className="neip-art"><span>NEIP</span><small>NIGERIA ENERGY<br/>INTELLIGENCE PLATFORM</small><b>36 + FCT</b></div>}
     <span className="visual-arrow">↗</span>
    </button>
    <div className="project-info"><div className="project-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="project-foot"><span>{p.tools}</span><button onClick={()=>setSelected(p)}>Explore project ↗</button></div>{caseStudySlugs[p.title]&&<a className="case-study-link" href={"/work/"+caseStudySlugs[p.title]}>Read project case study ↗</a>}</div>
   </motion.article>)}</div>
  </section>

  <section className="proof-section section-pad" aria-labelledby="proof-heading"><div className="page-wrap"><SectionTitle eyebrow="05 / EVIDENCE" title="Work you can inspect." desc="A few concrete details from the projects — with links to the underlying work so you can assess the implementation yourself."/><div className="proof-grid"><article className="proof-card"><strong>24</strong><span>SQL analysis queries</span><small>Loan portfolio analysis</small></article><article className="proof-card"><strong>37</strong><span>State/FCT records</span><small>NEIP prototype dataset</small></article><article className="proof-card"><strong>₦9.78m</strong><span>Sample sales revenue</span><small>20 orders · 102 units</small></article><article className="proof-card"><strong>3</strong><span>Integrated statements</span><small>Income · Balance Sheet · Cash Flow</small></article></div><p className="proof-disclaimer">Sales figures are from a sample project dataset. NEIP uses synthetic demonstration indicators, not official energy statistics. Project details and source links are provided for independent review.</p></div></section>

  <section className="contact-section section-pad" id="contact"><div className="page-wrap contact-grid"><div><SectionTitle eyebrow="06 / CONTACT" title="Have a good problem to solve?" desc="I’m interested in data, finance and software opportunities. Tell me what you’re building."/><a className="contact-email" href="mailto:kosiclement7@gmail.com">kosiclement7@gmail.com ↗</a><p className="contact-location">Based in Nigeria · Available for remote and onsite opportunities</p><div className="social-links"><a href="https://www.linkedin.com/in/clement-chukwu-73a559318/" target="_blank" rel="me noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/kosiclement7-collab" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://kosiclement7-collab.github.io/Chukwu_Clement_Super_CV.docx" target="_blank" rel="noopener noreferrer">Download CV ↓</a></div></div>
   <form className="contact-form" aria-label="Contact form" onSubmit={submit}><label>Your name<input autoComplete="name" required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label><label>Email address<input autoComplete="email" required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>What would you like to discuss?<textarea required rows="5" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..."/></label><button className="button button-primary" disabled={sending}>{sending?"Sending…":"Send message ↗"}</button>{status&&<div className="form-status" role="status"><p>{status}</p>{status.toLowerCase().includes("unable")&&<a href={"mailto:kosiclement7@gmail.com?subject="+encodeURIComponent("Portfolio enquiry")+"&body="+encodeURIComponent(form.message)}>Email directly instead ↗</a>}</div>}</form>
  </div></section>

  <a className="floating-contact" href="#contact"><span className="floating-contact-dot"/><span>Let’s talk</span><b>↗</b></a>

  <footer className="site-footer page-wrap"><a className="brand" href="#home"><span className="brand-mark">CC</span><span>CHUKWU CLEMENT</span></a><span>© {new Date().getFullYear()} Chukwu Clement. Built with intention.</span><a href="#home">Back to top ↑</a></footer>

  <AnimatePresence>{selected&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>{setSelected(null);setPreviewOpen(false)}}><motion.div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="project-modal" initial={{y:25,scale:.98}} animate={{y:0,scale:1}} exit={{y:20,scale:.98}} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>{setSelected(null);setPreviewOpen(false)}} aria-label="Close project details">✕</button><span className="eyebrow">{selected.type}</span><h2 id="project-modal-title">{selected.title}</h2><p>{selected.description}</p><div className="modal-tools"><strong>TOOLS & TECHNOLOGIES</strong><span>{selected.tools}</span></div>{previewUrls[selected.title]&&<div className="modal-preview-actions"><button className="button button-primary" onClick={()=>setPreviewOpen(!previewOpen)}>{previewOpen?"Close live preview":"Explore live demo ↗"}</button></div>}{previewOpen&&previewUrls[selected.title]&&<div className="modal-live-preview"><div className="preview-bar"><span>LIVE PROJECT PREVIEW</span><a href={previewUrls[selected.title]} target="_blank" rel="noreferrer">Open in new tab ↗</a></div><iframe src={previewUrls[selected.title]} title={selected.title+" live preview"} loading="lazy" sandbox="allow-scripts allow-forms allow-same-origin allow-popups" referrerPolicy="strict-origin-when-cross-origin"/></div>}<div className="modal-links">{selected.links.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label} ↗</a>)}{caseStudySlugs[selected.title]&&<a href={"/work/"+caseStudySlugs[selected.title]}>Read case study ↗</a>}</div></motion.div></motion.div>}</AnimatePresence>
 </main>;
}
