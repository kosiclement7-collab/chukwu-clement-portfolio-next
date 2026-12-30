import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
  description: "Chukwu Clement builds analytical dashboards, financial models, full-stack applications and data platforms.",
  metadataBase: new URL("https://chukwu-clement-portfolio-rust.vercel.app"),
  openGraph: {
    title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
    description: "Data analytics, financial modelling and full-stack development.",
    type: "website",
    images: [
      {
        url: "/portfolio-cover.svg",
        width: 1200,
        height: 630,
        alt: "Chukwu Clement — Data Analyst and Full-Stack Developer"
      }
    ]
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
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  </body></html>;
}
