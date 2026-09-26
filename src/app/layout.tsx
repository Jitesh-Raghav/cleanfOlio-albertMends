import Navbar from "@/components/navbar";
import { ScrollToTop } from "@/components/scroll-to-top";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { DATA } from "@/data/resume";
import ClickSound from "@/components/hooks/useAudioPlayer";
import { cn } from "@/lib/utils";
import type { Metadata, Viewport } from "next";
import {
  Inter as FontSans,
  Inter_Tight as FontDisplay,
  Instrument_Serif as FontSerif,
  JetBrains_Mono as FontMono,
} from "next/font/google";
import "./globals.css";

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const fontDisplay = FontDisplay({
  subsets: ["latin"],
  variable: "--font-display",
});

const fontSerif = FontSerif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const fontMono = FontMono({
  subsets: ["latin"],
  variable: "--font-mono",
});

// Export static metadata for bots
export const metadata: Metadata = {
  metadataBase: new URL(DATA.url), // e.g., https://jiteshraghav.vercel.app
  title: {
    default: DATA.name, // e.g., "Jitesh Raghav"
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description, // e.g., "I'm Jitesh, a full-stack dev..."
  icons: {
    icon: "/guy-worker-strong-figure-climb-260nw-1450624247.ico",
    apple: "/guy-worker-strong-figure-climb-260nw-1450624247.ico",
  },
  openGraph: {
    title: DATA.name,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    images: [`${DATA.url}/over.png`], // ✅ Absolute URL
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DATA.name,
    description: DATA.description,
    site: "@okayjitesh",
    creator: "@okayjitesh",
    images: [`${DATA.url}/over.png`], // ✅ Required for Twitter Card
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "", // Add search console ID if needed
    yandex: "",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

// ✅ Make sure homepage is statically rendered
export const dynamic = "force-static";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen w-full overflow-x-clip bg-background font-sans antialiased",
          fontSans.variable,
          fontDisplay.variable,
          fontSerif.variable,
          fontMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark">
          <TooltipProvider delayDuration={0}>
            <div aria-hidden="true" className="grain" />
            <SiteHeader />
            {children}
            <SiteFooter />
            <Navbar />
            <ScrollToTop />
            <ClickSound />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
