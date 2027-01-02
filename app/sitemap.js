export default function sitemap() {
  const base = "https://chukwu-clement-portfolio-rust.vercel.app";
  const routes = ["", "/work/neip", "/work/business-dashboard", "/work/loan-portfolio", "/work/financial-model", "/work/sales-dashboard", "/work/sql-analysis", "/work/datapro-dashboard", "/work/portfolio-backend-api", "/work/inflation-analysis", "/work/lendly"];
  return routes.map((route) => ({ url: base + route, lastModified: new Date(), changeFrequency: "monthly", priority: route === "" ? 1 : 0.7 }));
}
