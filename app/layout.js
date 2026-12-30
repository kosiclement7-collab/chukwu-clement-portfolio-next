import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
  description: "Chukwu Clement builds analytical dashboards, financial models, full-stack applications and data platforms.",
  metadataBase: new URL("https://chukwu-clement-portfolio-rust.vercel.app"),
  openGraph: {
    title: "Chukwu Clement | Data Analyst & Full-Stack Developer",
    description: "Data analytics, financial modelling and full-stack development.",
    images: ["https://raw.githubusercontent.com/kosiclement7-collab/kosiclement7-collab.github.io/main/profile.jpg"]
  }
};

export default function RootLayout({ children }) {
  return <html lang="en" suppressHydrationWarning><body>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  </body></html>;
}
