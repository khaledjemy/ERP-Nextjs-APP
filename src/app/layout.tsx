import "./globals.css";
import "@/app/assets/css/style.bundle.css";
import "@/app/assets/css/style.bundle.rtl.css";
import "@/app/assets/plugins/bootstrap-icons.min.css";
import Script from "next/script";
import { Cairo } from "next/font/google";


const cairo = Cairo({
  subsets: ["arabic"], 
  weight: ["300", "400", "500", "600", "700"],
});

import { Geist, Geist_Mono } from "next/font/google";
import LangWrapper from "@/app/LangWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ERP System",
  description: "ERP Frontend using Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  
  return (
    <html   data-bs-theme="light">
      <head >
        <Script id="theme-script" strategy="beforeInteractive">{`
          (function() {
            var defaultThemeMode = "light";
            var themeMode;
            if (document.documentElement) {
              if (document.documentElement.hasAttribute("data-bs-theme-mode")) {
                themeMode = document.documentElement.getAttribute("data-bs-theme-mode");
              } else {
                if (localStorage.getItem("data-bs-theme") !== null) {
                  themeMode = localStorage.getItem("data-bs-theme");
                } else {
                  themeMode = defaultThemeMode;
                }      
              }
              if (themeMode === "system") {
                themeMode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
              }
              document.documentElement.setAttribute("data-bs-theme", themeMode);
            }
          })();
        `}</Script>
      </head>
      <body  className={` ${cairo.className}  `}>
        <LangWrapper>{children}</LangWrapper>
      </body>
    </html>
  );
}
