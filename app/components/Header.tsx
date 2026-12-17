"use client";

import Link from "next/link";
import { useState } from "react";
import { HeaderLiveStrip, LanguageFlagBar } from "./HeaderLiveStrip";
import styles from "./HeaderMobileDirectory.module.css";

type HeaderProps = {
  transparent?: boolean;
  enquireHref?: string;
  enquireLabel?: string;
};

const tickerItems = [
  "YTL Hotels opens JW Marriott Hotel Johor Bahru, within reach of Forest City. Could closer ties with Singapore drive further growth in Johor?",
  "F1 PODIUM AT SEPANG, MALAYSIA — 4 October 2026: 1st Max Verstappen (Red Bull Racing) · 2nd Kimi Antonelli (Mercedes) · 3rd Lewis Hamilton (Ferrari) — Bahrain Grand Prix in Malaysia",
  "NEW SWEDISH PARTNER — Bremberg International Estate has joined the PF EuroAsia collaboration group",
  "MALAYSIA TOURISM GROWTH — 10.6 million international visitor arrivals in Q1 2026, up 5.4% year-on-year",
  "CHINA VISITOR MOMENTUM — 1.4 million visitor arrivals from China in Q1 2026, up 25.2% year-on-year",
  "DOMESTIC TOURISM STRONG — 74.7 million domestic visitors in Q1 2026, up 7.2%, with expenditure reaching RM34.0 billion",
];

const tickerText = tickerItems.join("   ◆   ");

function TickerCopy({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <span className="news-ticker-copy" aria-hidden={duplicate || undefined}>
      <a href="https://www.eerstekamer.nl/nieuws/20261215/senaat_kiest_voor" tabIndex={duplicate ? -1 : undefined}>
        DUTCH BOX 3: Senate approves reform. 2029 is the target; the start date is not yet fixed.
      </a>
      <span aria-hidden="true">{"   ◆   "}</span>
      <Link href="/markets/malaysia" tabIndex={duplicate ? -1 : undefined}>
        {tickerText}
      </Link>
    </span>
  );
}

export function Header({
  transparent = false,
  enquireHref = "/enquire",
  enquireLabel = "Enquire",
}: HeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="news-ticker" role="region" aria-label="Latest PF EuroAsia news and market updates">
        <span className="news-ticker-label">Latest</span>
        <div className="news-ticker-window">
          <div className="news-ticker-track">
            <TickerCopy />
            <TickerCopy duplicate />
          </div>
        </div>
      </div>

      <header className={`site-header ${transparent ? "is-transparent" : ""}`}>
      <div className="site-shell header-inner">
        <Link className="brand" href="/" aria-label="Property Facilitators EuroAsia home">
          <span className="brand-lockup" aria-hidden="true">
            <img className="brand-symbol" src="/images/pf-gold-symbol.png" alt="" />
            <span className="brand-words"><b>Property</b><b>Facilitators</b></span>
            <span className="brand-region">EuroAsia</span>
          </span>
        </Link>

        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          <Link className={styles.navButton} href="/about" onClick={() => setOpen(false)}>About Us</Link>
          <Link className={styles.navButton} href="/spain-gateway" onClick={() => setOpen(false)}>Spain</Link>
          <Link className={styles.navButton} href="/markets/sweden" onClick={() => setOpen(false)}>Sweden</Link>
          <Link className={styles.navButton} href="/asia-gateway" onClick={() => setOpen(false)}>Malaysia &amp; Asia</Link>
          <Link className={styles.navButton} href="/guides/mm2h-malaysia" onClick={() => setOpen(false)}>Residency</Link>
          <Link className={styles.navButton} href="/services/malaysia-company-formation" onClick={() => setOpen(false)}>Company Formation</Link>
          <Link className={styles.navButton} href="/#collaboration-network" onClick={() => setOpen(false)}>Collaborators</Link>
          <Link className="nav-enquire" href={enquireHref} onClick={() => setOpen(false)}>
            {enquireLabel} <span>→</span>
          </Link>
        </nav>

        <span className={styles.mobileDirectory} aria-hidden="true">Directory</span>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>

      <HeaderLiveStrip />
      <LanguageFlagBar />
      </header>
    </>
  );
}
