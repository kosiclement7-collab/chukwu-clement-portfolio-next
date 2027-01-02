import "./globals.css";
import { ThemeProvider } from "next-themes";

const siteUrl = "https://chukwu-clement-portfolio-rust.vercel.app";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": siteUrl + "/#person",
      name: "Chukwu Clement",
      url: siteUrl,
      jobTitle: "Data Analyst and Full-Stack Developer",
      email: "mailto:kosiclement7@gmail.com",
      address: { "@type": "PostalAddress", addressCountry: "NG" },
      sameAs: [
        "https://github.com/kosiclement7-collab",
        "https://www.linkedin.com/in/clement-chukwu-73a559318/"
      ],
      knowsAbout: [
        "Data analytics",
        "SQL",
        "Business intelligence",
        "Financial modelling",
        "React",
        "Vue",
        "Node.js",
        "PostgreSQL"
      ]
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl,
      name: "Chukwu Clement — Portfolio",
      publisher: { "@id": siteUrl + "/#person" }
    }
  ]
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Chukwu Clement | Data Analyst, Full-Stack Developer & Financial Modelling",
  description: "Nigeria-based Data Analyst and Full-Stack Developer. Explore SQL analysis, business intelligence dashboards, financial models, React and Vue interfaces, Node.js APIs and practical software projects.",
  applicationName: "Chukwu Clement Portfolio",
  authors: [{ name: "Chukwu Clement", url: siteUrl }],
  creator: "Chukwu Clement",
  publisher: "Chukwu Clement",
  keywords: [
    "Chukwu Clement",
    "Data Analyst Nigeria",
    "Junior Data Analyst",
    "Business Intelligence Analyst",
    "Full-Stack Developer Nigeria",
    "Frontend Developer",
    "SQL",
    "Excel",
    "Power BI",
    "Financial Modelling",
    "React",
    "Vue.js",
    "Node.js",
    "PostgreSQL"
  ],
  alternates: { canonical: siteUrl + "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" },
  openGraph: {
    title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
    description: "Data analytics, financial modelling and full-stack development. Explore practical projects, technical case studies and ways to work together.",
    type: "website",
    url: siteUrl + "/",
    siteName: "Chukwu Clement Portfolio",
    images: [{
      url: "/portfolio-cover.svg",
      width: 1200,
      height: 630,
      alt: "Chukwu Clement — Data Analyst and Full-Stack Developer"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
    description: "Data analytics, financial modelling and full-stack development.",
    images: ["/portfolio-cover.svg"]
  }
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  </body></html>;
}
