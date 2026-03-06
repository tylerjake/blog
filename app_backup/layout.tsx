import "./globals.css";
import React from "react";
import Script from "next/script";
import { Header, Footer } from "../components/restics-layout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Restics Libraries CSS */}
        <link rel="stylesheet" href="/assets/icon/flaticon_restics.css" />
        <link rel="stylesheet" href="/assets/vendor/bootstrap/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/vendor/splide/splide.min.css" />
        <link rel="stylesheet" href="/assets/vendor/swiper/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/vendor/slim-select/slimselect.css" />
        <link rel="stylesheet" href="/assets/vendor/animate-wow/animate.min.css" />
        <link rel="stylesheet" href="/assets/vendor/flatpickr/flatpickr.min.css" />
        {/* Restics Custom CSS */}
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />

        {/* Restics Scripts */}
        <Script src="/assets/vendor/bootstrap/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        <Script src="/assets/vendor/splide/splide.min.js" strategy="lazyOnload" />
        <Script src="/assets/vendor/swiper/swiper-bundle.min.js" strategy="lazyOnload" />
        <Script src="/assets/vendor/animate-wow/wow.min.js" strategy="lazyOnload" />
        <Script src="/assets/js/main.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
