import "./globals.css";
import React from "react";
import Link from "next/link";

function Header() {
  return (
    <>
      <div className="status-bar">
        <div className="status-bar-item">
          <div className="status-dot"></div>
          <span>VOID JOURNAL — LIVE</span>
        </div>
        <div className="status-bar-item">
          <span>AI · SPACE · CYBERCULTURE · BIOTECH · QUANTUM</span>
        </div>
        <div className="status-bar-item" style={{ marginLeft: 'auto' }}>
          <span>EST. 2024 — DISPATCHES FROM THE EDGE</span>
        </div>
      </div>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="logo">
            <span className="logo-dot"></span>
            VOID
          </Link>
          <nav className="nav">
            <Link href="/">Home</Link>
            <Link href="/post">Archive</Link>
            <Link href="/admin" className="admin-cta">CMS ↗</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-logo">VOID</div>
        <div className="footer-copy">
          © {new Date().getFullYear()} VOID Journal — Dispatches from the technological edge
        </div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/post">Archive</Link>
          <Link href="/admin">CMS</Link>
        </div>
      </div>
    </footer>
  );
}

export const metadata = {
  title: "VOID — Technology & Future",
  description: "Dispatches from the technological edge. Deep dives into AI, space, cyberculture, biotech and quantum computing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
