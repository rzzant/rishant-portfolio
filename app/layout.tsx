import type { Metadata, Viewport } from "next";
import {
  Outfit,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { PROFILE } from "./data/portfolio";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.portfolioUrl),
  title: {
    default: `${PROFILE.name} — Software Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "Software Engineer focused on backend engineering, AI-powered applications, and practical software systems. B.Tech CSE student at MIT World Peace University, Pune.",
  keywords: [
    "Rishant Singh",
    "Software Engineer",
    "Backend Engineering",
    "AI Applications",
    "FastAPI",
    "Spring Boot",
    "Next.js",
    "PyTorch",
    "RAG",
    "Systems Programming",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PROFILE.portfolioUrl,
    siteName: `${PROFILE.name} — Portfolio`,
    title: `${PROFILE.name} — Software Engineer`,
    description:
      "Backend engineering, AI-powered applications, and practical software systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Software Engineer`,
    description:
      "Backend engineering, AI-powered applications, and practical software systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#090909] text-[#eae7e0] selection:bg-[#eae7e0] selection:text-[#090909]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:border focus:border-[#eae7e0] focus:bg-[#090909] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-[#eae7e0]"
        >
          Skip to main content
        </a>

        <Navbar />

        <div id="main-content" className="min-h-screen">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
