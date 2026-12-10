import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import ChatBot from "@/components/ChatBot";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Cursor from "@/components/motion/Cursor";
import { PageTransitionProvider } from "@/components/motion/PageTransition";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://reborn-agency.com"),
  title: {
    default: "Reborn | Agence de branding : on fait renaître les marques",
    template: "%s | Reborn, agence de branding",
  },
  description:
    "Reborn est une agence de branding à Paris : stratégie de marque, identité visuelle, naming, direction artistique, site web et réseaux sociaux. Nouvelle image, nouvelle stratégie, nouvelle énergie.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: "en_US",
    siteName: "Reborn",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const bootScript = `try{if(sessionStorage.getItem('rb-seen'))document.documentElement.classList.add('rb-seen');var l=localStorage.getItem('reborn-lang');if(l==='en')document.documentElement.lang='en';}catch(e){document.documentElement.classList.add('rb-seen')}setTimeout(function(){document.documentElement.classList.add('rb-ready')},2600);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`#rb-preloader{display:none!important}#rb-site{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        <LangProvider>
          <PageTransitionProvider>
            <SmoothScroll />
            <Preloader />
            <div id="rb-site">
              <Header />
              <main id="contenu" className="relative z-10 rounded-b-[32px] bg-white shadow-[0_24px_60px_-30px_rgba(10,10,10,0.35)] md:rounded-b-[48px]">
                {children}
              </main>
              <Footer />
            </div>
            <ChatBot />
            <Cursor />
          </PageTransitionProvider>
        </LangProvider>
      </body>
    </html>
  );
}
