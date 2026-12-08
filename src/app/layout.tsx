import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LenisPageRoot } from "@/components/LenisPageRoot";
import { NavBar } from "@/components/NavBar";
import { PageTransition } from "@/components/PageTransition";
import { Footer } from "@/components/Footer";
import { HuftPortal } from "@/components/huft/HuftPortal";
import { assetUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Home — End Speciesism",
  description: "A story about two truck buddies ending up in separate worlds",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="[--font-poster-cut-neue:poster-cut-neue]"
    >
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/yuh6oyj.css" />
        <link rel="stylesheet" href={assetUrl("/pace.css")} />
      </head>
      <body className="bg-bg-1 font-sans text-base text-fg-1 [scrollbar-gutter:stable]">
        <Script src={assetUrl("/pace.min.js")} strategy="lazyOnload" />
        <LenisPageRoot>
          <NavBar className="!fixed left-0 top-0 w-full" />
          <main className="relative z-10">
            <PageTransition
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {children}
            </PageTransition>
          </main>
          <Footer />
          <HuftPortal />
        </LenisPageRoot>
      </body>
    </html>
  );
}
