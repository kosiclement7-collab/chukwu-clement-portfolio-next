const cases = {
  neip: {
    category: "Full-stack · Energy intelligence",
    title: "Nigeria Energy Intelligence Platform",
    summary: "A map-led prototype for exploring state-level electricity and energy indicators across Nigeria, with public dashboards and an administrative data workflow.",
    context: "The challenge called for a responsive public-facing energy intelligence experience combining a Nigeria state map, indicator visualisations, an indicator database and an administrative dataset-upload workflow.",
    approach: ["Built a React-based interface with overview, state analysis, energy projects and data-management views.", "Connected the frontend to a Node.js API and Supabase PostgreSQL data store.", "Used Leaflet for the Nigeria map and Chart.js for interactive visualisations.", "Included administrator authentication and CSV upload/export workflows."],
    stack: "React · JavaScript · Node.js · Supabase · PostgreSQL · PostGIS · Leaflet · Chart.js",
    note: "This is a demonstration prototype. Its synthetic demonstration indicators must not be interpreted as official Nigerian energy statistics.",
    links: [["Live platform","https://kosiclement7-collab.github.io/neip-energy-intelligence/"],["Frontend repository","https://github.com/kosiclement7-collab/neip-energy-intelligence"],["Backend repository","https://github.com/kosiclement7-collab/neip-backend"]]
  },
  "business-dashboard": {
    category: "Full-stack · Business application",
    title: "Personal & Business Dashboard App",
    summary: "A multi-user dashboard application for bringing personal finance tracking and business performance information into one interface.",
    context: "The project explores how a single application can support different users with secure access to personal and business dashboard views.",
    approach: ["Implemented a Node.js and Express backend.", "Used PostgreSQL for persistent application data.", "Added JWT-based authentication to support protected user access.", "Built a deployed application interface for interacting with the dashboard."],
    stack: "Node.js · Express · PostgreSQL · JWT · JavaScript",
    note: "The project description is limited to the implemented features and technologies listed in the portfolio.",
    links: [["Live application","https://kosiclement7-collab.github.io/dashboard-app/"],["Source repository","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io/tree/main/dashboard-app"]]
  },
  "loan-portfolio": {
    category: "Data analytics · Credit risk",
    title: "Loan Portfolio Analysis & Risk Dashboard",
    summary: "A SQL-led analysis of loan portfolio performance, repayment patterns, outstanding balances and customer risk indicators.",
    context: "The analysis is structured to make key portfolio questions easier to investigate, including repayment behaviour, defaults, outstanding exposure and changes over time.",
    approach: ["Developed 24 SQL queries to investigate portfolio and repayment data.", "Produced KPI views for repayment, default and outstanding balances.", "Examined monthly trends and customer risk patterns.", "Presented the analysis through an Excel dashboard."],
    stack: "SQL · SQLite · Excel",
    note: "The dashboard and queries are analytical project work; no external portfolio performance claims are made here.",
    links: [["View dashboard","https://1drv.ms/x/c/ef7c90b6be4537af/IQCFrGgK2c4yQZKJuWMvNinCASK5llNrz6FNcI__L45PVAk?e=jP6kVh"],["SQL analysis","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io/blob/main/Loan_Portfolio_Analysis.sql"]]
  },
  "financial-model": {
    category: "Financial modelling · Valuation",
    title: "Integrated Three-Statement Financial Model",
    summary: "An Excel financial model connecting the Income Statement, Balance Sheet and Cash Flow Statement with forecasts and DCF valuation.",
    context: "The model brings the three core financial statements into one integrated structure so that historical performance, projected results and valuation assumptions can be reviewed together.",
    approach: ["Organised historical financials and forecast periods in an integrated model.", "Connected the Income Statement, Balance Sheet and Cash Flow Statement.", "Included discounted cash flow valuation.", "Included scenario analysis around WACC and terminal growth assumptions."],
    stack: "Excel · Three-statement modelling · Forecasting · DCF",
    note: "Open the workbook to inspect the model structure and assumptions directly.",
    links: [["View financial model","https://1drv.ms/x/c/ef7c90b6be4537af/IQBWgRhx0frqQoLo-4gidQ60AUOrCzEUsFoqxdEkVjLH-uI?e=KyMgV1"]]
  }
};

export function generateStaticParams() {
  return Object.keys(cases).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = cases[slug];
  return {
    title: project ? project.title + " | Chukwu Clement" : "Project | Chukwu Clement",
    description: project?.summary || "Project case study by Chukwu Clement."
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = cases[slug];
  if (!project) return <main className="page-wrap case-study-page"><h1>Project not found.</h1><a className="back-link" href="/#projects">← Back to projects</a></main>;
  const preview = slug === "neip" ? "https://kosiclement7-collab.github.io/neip-energy-intelligence/" : slug === "business-dashboard" ? "https://kosiclement7-collab.github.io/dashboard-app/" : null;
  return <main className="case-study-page">
    <header className="site-header"><a className="brand" href="/"><span className="brand-mark">CC</span><span>CHUKWU CLEMENT</span></a><a className="back-link" href="/#projects">← All projects</a></header>
    <section className="case-study-hero page-wrap">
      <span className="eyebrow">{project.category}</span>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      <div className="case-study-meta"><span>PROJECT CASE STUDY</span><span>TOOLS: {project.stack}</span></div>
      <div className="case-study-actions">{project.links.map(([label,url])=><a key={label} href={url} target="_blank" rel="noreferrer">{label} ↗</a>)}</div>
    </section>
    {preview && <section className="case-study-live page-wrap"><div className="case-study-live-heading"><span className="eyebrow">INTERACTIVE DEMONSTRATION</span><a href={preview} target="_blank" rel="noreferrer">Open full application ↗</a></div><div className="case-study-live-frame"><iframe src={preview} title={project.title+" interactive demonstration"} loading="lazy" sandbox="allow-scripts allow-forms allow-same-origin allow-popups" referrerPolicy="strict-origin-when-cross-origin"/></div><p className="case-study-live-note">The embedded application is an external live demonstration. If the host prevents embedding, use “Open full application”.</p></section>}
    <div className="case-study-content page-wrap">
      <article className="case-study-body">
        <section><h2>Project context</h2><p>{project.context}</p></section>
        <section><h2>Implementation overview</h2><ul>{project.approach.map((item)=><li key={item}>{item}</li>)}</ul></section>
        <section><h2>Technology</h2><p>{project.stack}</p></section>
        <section><h2>Notes</h2><p>{project.note}</p></section>
      </article>
      <aside className="case-study-aside"><h3>PROJECT SNAPSHOT</h3><p>{project.category}</p><p>{project.stack}</p><a className="back-link" href="/#contact">Discuss a similar project ↗</a></aside>
    </div>
    <footer className="site-footer page-wrap"><a className="brand" href="/"><span className="brand-mark">CC</span><span>CHUKWU CLEMENT</span></a><a href="/#projects">More projects ↑</a></footer>
  </main>;
}
