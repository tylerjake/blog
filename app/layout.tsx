import "./globals.css";
import React from "react";
import Link from "next/link";
import BackToTop from "../components/BackToTop";
import KeyboardShortcuts from "../components/KeyboardShortcuts";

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
        <div className="status-bar-item" style={{ marginLeft: "auto" }}>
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
            <Link href="/" title="g+h">Home</Link>
            <Link href="/post" title="/ or g+a">Archive</Link>
            <Link href="/about" title="g+b">About</Link>
            <Link href="/admin" className="nav-badge">
              CMS ↗
            </Link>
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
          © {new Date().getFullYear()} VOID Journal — Dispatches from the
          technological edge
        </div>
        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/post">Archive</Link>
          <Link href="/about">About</Link>
          <Link href="/admin">CMS</Link>
          <a href="/feed.xml" target="_blank" rel="noopener noreferrer">RSS</a>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.55rem",
              color: "var(--text-dim)",
              letterSpacing: "0.08em",
              marginLeft: "1rem",
            }}
          >
            Press <strong style={{ color: "var(--text-muted)" }}>?</strong> for shortcuts
          </span>
        </div>
      </div>
    </footer>
  );
}

export const metadata = {
  title: "VOID — Technology & Future",
  description:
    "Dispatches from the technological edge. Deep dives into AI, space, cyberculture, biotech and quantum computing.",
  openGraph: {
    title: "VOID — Technology & Future",
    description:
      "Dispatches from the technological edge. Deep dives into AI, space, cyberculture, biotech and quantum computing.",
    type: "website",
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <BackToTop />
        <KeyboardShortcuts />
      </body>
    </html>
  );
}
