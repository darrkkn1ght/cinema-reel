import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { directorProfile } from "@/data/director";
import { StudioEntrance } from "@/components/StudioEntrance";

const display = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${directorProfile.fullName} — Film Director & Cinematographer`,
  description: directorProfile.tagline,
  openGraph: {
    title: `${directorProfile.fullName} — Film Director & Cinematographer`,
    description: directorProfile.tagline,
    type: "website",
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
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(!sessionStorage.getItem("studio-intro-v4")){document.documentElement.setAttribute("data-studio-intro","active");}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#1E40FF] selection:text-white">
        <div id="studio-shield" aria-hidden="true" />
        <StudioEntrance />
        {children}
      </body>
    </html>
  );
}
