import { notFound } from "next/navigation";

const cases = {
  "sales-dashboard": {
    category: "Data analytics · Sales performance", title: "Sales Performance Dashboard",
    summary: "An Excel dashboard project for reviewing revenue, order volume, units sold and product and location performance.",
    context: "The project uses a sample sales dataset to organise core commercial measures into a dashboard that supports quick performance review.",
    approach: ["Structured sample data for analysis of revenue, units, orders and average order value.", "Built dashboard views for product and location performance.", "Highlighted the Lagos sales contribution for geographic comparison.", "Presented the analysis in an Excel workbook for direct inspection."],
    stack: "Excel · Sales analysis · KPI reporting",
    result: "The sample dataset contains ₦9,783,000 in revenue across 20 orders and 102 units. These are project-dataset figures, not verified client business results.",
    note: "The figures describe the sample dataset used in the portfolio project.",
    links: [["View workbook","https://1drv.ms/x/c/ef7c90b6be4537af/IQAySVTpl6BiT5c_KVGmx37HAWshQVceRJx692VkHZ5F2Wg?e=anMk2e"]]
  },
  "sql-analysis": {
    category: "Data analytics · SQL", title: "SQL Data Analysis",
    summary: "A SQL project exploring customer, sales and business data to answer structured analytical questions.",
    context: "The project demonstrates a query-led workflow for investigating relational data and turning results into useful business observations.",
    approach: ["Used SQL queries to explore supplied customer and sales data.", "Applied relational querying and aggregations to answer business questions.", "Organised the work into a readable project walkthrough.", "Linked the analysis to its source files for inspection."],
    stack: "SQL · SQLite · Relational querying",
    result: "The project provides a query-based analysis and public walkthrough; no external business impact is claimed.",
    note: "Review the linked project page and repository for the underlying queries and analysis.",
    links: [["Project walkthrough","https://kosiclement7-collab.github.io/sql-project.html"],["Source repository","https://github.com/kosiclement7-collab/kosiclement7-collab.github.io"]]
  },
  neip: {
    category: "Full-stack · Energy intelligence",
    title: "Nigeria Energy Intelligence Platform",
    summary: "A map-led prototype for exploring state-level electricity and energy indicators across Nigeria, with public dashboards and an administrative data workflow.",
    context: "The challenge called for a responsive public-facing energy intelligence experience combining a Nigeria state map, indicator visualisations, an indicator database and an administrative dataset-upload workflow.",
    contribution: "This published NEIP prototype is my solo-developed project. I independently built the current implementation, including the frontend, backend integration, Supabase data layer, Nigeria state map, dashboard views and administrator data-management workflow. A separate official team version is currently in development; it is not the version represented by this live demo.",
    approach: ["Built the React interface with overview, state analysis, energy projects and data-management views.", "Connected the frontend to a Node.js API and Supabase PostgreSQL data store.", "Used Leaflet for the Nigeria map and Chart.js for interactive visualisations.", "Included administrator authentication and CSV upload/export workflows."],
    stack: "React · JavaScript · Node.js · Supabase · PostgreSQL · PostGIS · Leaflet · Chart.js",
    result: "Independently delivered a working solo prototype with a Nigeria map, 37 state/FCT records, dashboard views and a CSV-oriented data-management workflow.",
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
    result: "Delivered a deployed dashboard project with a Node/Express backend, PostgreSQL data storage and JWT-based authentication work.",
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
    result: "Produced 24 SQL analytical queries, portfolio KPI views and an Excel dashboard for reviewing repayment, default, outstanding balances and customer patterns.",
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
    result: "Built an integrated three-statement structure with forecast periods, DCF valuation and WACC-versus-terminal-growth sensitivity analysis.",
    note: "Open the workbook to inspect the model structure and assumptions directly.",
    links: [["View financial model","https://1drv.ms/x/c/ef7c90b6be4537af/IQBWgRhx0frqQoLo-4gidQ60AUOrCzEUsFoqxdEkVjLH-uI?e=KyMgV1"]]
  },
  "datapro-dashboard": {
    category: "Web development · Data visualisation",
    title: "DataPro Analytics Dashboard",
    summary: "An interactive browser-based analytics dashboard for importing CSV data and exploring key metrics through charts, filters and drill-down views.",
    context: "The project focuses on making tabular data easier to inspect without requiring a user to write queries or build charts manually.",
    approach: [
      "Implemented CSV import as the entry point for user-supplied datasets.",
      "Calculated and displayed dynamic KPI summaries from imported data.",
      "Used Chart.js to present interactive visual summaries.",
      "Added filtering and drill-down interactions to support closer inspection."
    ],
    stack: "HTML · CSS · JavaScript · Chart.js",
    result: "Delivered a browser-based dashboard prototype with CSV import, dynamic KPIs, interactive charts, filtering and drill-down analysis.",
    note: "Use a representative CSV file when testing the import workflow; dashboard outputs depend on the structure and quality of the uploaded data.",
    links: [["Live dashboard", "https://kosiclement7-collab.github.io/datapro-analytics-dashboard/"]]
  },
  "portfolio-backend-api": {
    category: "Backend development · REST API",
    title: "Portfolio Backend API",
    summary: "A Node.js and Express backend service used by the portfolio contact form to process visitor enquiries.",
    context: "The portfolio needs a backend endpoint to receive structured contact-form submissions and return a success or error response to the frontend.",
    approach: [
      "Implemented the service using Node.js and Express.",
      "Exposed a REST endpoint for portfolio contact submissions.",
      "Connected the frontend contact form to the hosted API.",
      "Handled response states in the frontend so visitors receive feedback after an attempted submission."
    ],
    stack: "Node.js · Express · REST API",
    result: "A separately hosted backend service connected to the portfolio's contact workflow.",
    note: "The live API endpoint is provided for inspection. A successful homepage load does not by itself prove that email delivery is working; the contact workflow should be tested with an authorised test submission.",
    links: [["Open API service", "https://chukwu-clement-portfolio-api.onrender.com"]]
  },
  "inflation-analysis": {
    category: "Data analytics · Economic indicators",
    title: "Nigeria Inflation & Cost-of-Living Analysis",
    summary: "An Excel analysis of selected essential goods and services in Nigeria from January to July 2026, focusing on monthly averages and price movements.",
    context: "The project examines how selected everyday prices changed across a defined seven-month period and organises the observations for easier comparison.",
    approach: [
      "Organised the collected price observations by month and item.",
      "Calculated monthly average prices for comparison.",
      "Reviewed price movements across the January–July 2026 period.",
      "Presented the analysis in an Excel workbook for inspection."
    ],
    stack: "Excel · Data cleaning · Descriptive analysis",
    result: "Produced a structured seven-month price analysis with monthly averages and price-movement comparisons.",
    note: "This is a project analysis of selected observations, not an official CPI release or a substitute for Nigeria's published inflation statistics.",
    links: [["View analysis workbook", "https://1drv.ms/x/c/ef7c90b6be4537af/IQD8gZ_IEU7-R60SkSwKvn0HAVr5YBNyCQbOSRQh6b4Qs8s?e=eNtxe1"]]
  },
  lendly: {
    category: "Fintech prototype · Loan operations",
    title: "Lendly",
    summary: "A fintech loan-wallet prototype for tracking loan disbursements, repayments, collections and portfolio risk.",
    context: "The prototype explores a simple workflow for monitoring loan activity and keeping key loan-operation information together.",
    approach: [
      "Created the application prototype using Base44.",
      "Organised the main loan-wallet workflow around disbursements and repayments.",
      "Included views for collections and portfolio-risk monitoring.",
      "Published a live demonstration for product-flow inspection."
    ],
    stack: "Base44 · Fintech product prototyping",
    result: "Delivered a live fintech prototype focused on loan disbursement, repayment, collections and portfolio monitoring.",
    note: "This is a Base44-built prototype. It is presented as product prototyping work, not as a claim that the application was independently engineered from scratch with a custom backend.",
    links: [["Open live prototype", "https://adorable-lend-flow-core.base44.app"]]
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
    description: project?.summary || "Project case study by Chukwu Clement.",
    alternates: { canonical: "/work/" + slug },
    openGraph: { title: (project?.title || "Project") + " | Chukwu Clement", description: project?.summary || "Project case study by Chukwu Clement.", type: "article" }
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = cases[slug];
  if (!project) notFound();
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
        {project.contribution && <section><h2>My contribution</h2><p>{project.contribution}</p></section>}
        <section><h2>Implementation overview</h2><ul>{project.approach.map((item)=><li key={item}>{item}</li>)}</ul></section>
        {project.result && <section><h2>Deliverables & outcome</h2><p>{project.result}</p></section>}
        <section><h2>Technology</h2><p>{project.stack}</p></section>
        <section><h2>Notes</h2><p>{project.note}</p></section>
      </article>
      <aside className="case-study-aside"><h3>PROJECT SNAPSHOT</h3><p>{project.category}</p><p>{project.stack}</p><a className="back-link" href="/#contact">Discuss a similar project ↗</a></aside>
    </div>
    <footer className="site-footer page-wrap"><a className="brand" href="/"><span className="brand-mark">CC</span><span>CHUKWU CLEMENT</span></a><a href="/#projects">More projects ↑</a></footer>
  </main>;
}
