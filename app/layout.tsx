import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import SmoothScroll from "@/components/motion/SmoothScroll";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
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

// Langue choisie lors d'une visite précédente, connue avant l'affichage
const bootScript = `try{if(localStorage.getItem('reborn-lang')==='en')document.documentElement.lang='en'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="font-sans">
        <LangProvider>
          <SmoothScroll />
          <Header />
          <main id="page">{children}</main>
          <Footer year={new Date().getFullYear()} />
          <ChatBot />
        </LangProvider>
      </body>
    </html>
  );
}
