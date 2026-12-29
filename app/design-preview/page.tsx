import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PF EuroAsia | Private homepage design concept",
  robots: { index: false, follow: false },
};

export default function DesignPreview() {
  return (
    <main className="pf-concept">
      <style>{`
        .pf-concept { --paper:#f8f5ed; --surface:#fffdf8; --ink:#272923; --muted:#565b54; --accent:#795a25; --rule:#d8ccb4; background:var(--paper); color:var(--ink); min-height:100vh; font-family:var(--sans,Arial,sans-serif); }
        .pf-concept:has(#pf-concept-dark:checked) { --paper:#121918; --surface:#1c2523; --ink:#f7f3e8; --muted:#c7c9c1; --accent:#e0c58f; --rule:#58615b; }
        .pf-concept * { box-sizing:border-box; }
        .pf-concept a { color:inherit; }
        .pf-concept a:focus-visible,.pf-concept label:focus-visible { outline:2px solid var(--accent); outline-offset:4px; }
        .pf-concept .pc-shell { width:min(1220px,calc(100% - 72px)); margin-inline:auto; }
        .pf-concept .pc-preview { display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; padding:12px 0; border-bottom:1px solid var(--rule); font-size:12px; color:var(--muted); }
        .pf-concept .pc-theme { display:flex; flex-wrap:wrap; gap:8px; align-items:center; border:0; margin:0; padding:0; }
        .pf-concept .pc-theme label { display:flex; align-items:center; gap:5px; padding:8px 12px; border:1px solid var(--rule); border-radius:2px; cursor:pointer; }
        .pf-concept .pc-theme input { accent-color:var(--accent); }
        .pf-concept .pc-header { display:flex; align-items:center; justify-content:space-between; gap:24px; padding:20px 0; }
        .pf-concept .pc-brand { display:flex; align-items:center; gap:12px; text-decoration:none; flex-shrink:0; }
        .pf-concept .pc-brand img { width:46px; height:46px; object-fit:contain; }
        .pf-concept .pc-brand-name { font:400 23px/1.04 var(--serif,Georgia,serif); letter-spacing:-.03em; }
        .pf-concept .pc-brand-name small { display:block; font:600 10px/1.5 var(--sans,Arial,sans-serif); color:var(--accent); letter-spacing:.22em; text-transform:uppercase; }
        .pf-concept .pc-nav { display:flex; gap:25px; align-items:center; font-size:13px; flex-wrap:wrap; }
        .pf-concept .pc-nav a { text-decoration:none; }
        .pf-concept .pc-nav a:hover,.pf-concept .pc-textlink:hover { text-decoration:underline; text-underline-offset:4px; }
        .pf-concept .pc-enquire { border:1px solid var(--accent); padding:12px 17px; color:var(--accent); font-weight:600; }
        .pf-concept .pc-hero { position:relative; isolation:isolate; display:grid; min-height:clamp(460px,46vw,630px); align-items:end; overflow:hidden; background:#25312f url('/images/hero-villa.webp') center 55% / cover no-repeat; color:#fff; }
        .pf-concept .pc-hero::before { content:''; position:absolute; inset:0; z-index:-1; background:linear-gradient(90deg,rgba(13,25,24,.82),rgba(13,25,24,.31) 72%,rgba(13,25,24,.08)),linear-gradient(0deg,rgba(12,21,20,.36),transparent 80%); }
        .pf-concept .pc-hero-copy { max-width:790px; padding:clamp(32px,5vw,76px); }
        .pf-concept .pc-kicker { font:600 11px/1.5 var(--sans,Arial,sans-serif); text-transform:uppercase; letter-spacing:.17em; color:var(--accent); margin:0 0 16px; }
        .pf-concept .pc-hero .pc-kicker { color:#f1d8a4; }
        .pf-concept h1,.pf-concept h2,.pf-concept h3 { margin:0; font-family:var(--serif,Georgia,serif); font-weight:400; letter-spacing:-.035em; }
        .pf-concept h1 { font-size:clamp(49px,6.6vw,88px); line-height:.97; }
        .pf-concept .pc-hero h1 em { font-style:normal; color:#f1d8a4; display:block; }
        .pf-concept .pc-hero p:not(.pc-kicker) { max-width:580px; font-size:clamp(15px,1.35vw,19px); line-height:1.55; margin:22px 0 28px; color:#fff; }
        .pf-concept .pc-actions { display:flex; flex-wrap:wrap; gap:12px; }
        .pf-concept .pc-action { display:inline-flex; min-height:48px; align-items:center; justify-content:space-between; gap:18px; padding:12px 19px; text-decoration:none; font-size:14px; font-weight:600; letter-spacing:.015em; border:1px solid #f1d8a4; color:#fff; background:rgba(15,27,25,.66); }
        .pf-concept .pc-action:hover { background:#f1d8a4; color:#202520; }
        .pf-concept .pc-section { padding:clamp(44px,6vw,90px) 0; }
        .pf-concept .pc-section-title { display:flex; gap:24px; justify-content:space-between; align-items:end; margin-bottom:26px; }
        .pf-concept h2 { font-size:clamp(34px,4vw,55px); line-height:1.06; }
        .pf-concept .pc-section-title p { margin:0; max-width:380px; color:var(--muted); line-height:1.6; font-size:14px; }
        .pf-concept .pc-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:28px; }
        .pf-concept .pc-card { display:block; text-decoration:none; background:var(--surface); }
        .pf-concept .pc-card:hover .pc-card-name { text-decoration:underline; text-underline-offset:5px; }
        .pf-concept .pc-card-image { aspect-ratio:16/10; background-color:#5b6b61; background-size:cover; background-position:center; }
        .pf-concept .pc-spain { background-image:url('/images/madronal-overview.webp'); }
        .pf-concept .pc-asia { background-image:url('/images/malaysia-travel-pool-skyline.webp'); }
        .pf-concept .pc-card-body { padding:26px 26px 30px; border:1px solid var(--rule); border-top:0; }
        .pf-concept .pc-card-name { display:flex; gap:16px; align-items:center; justify-content:space-between; font:400 clamp(31px,3.8vw,48px)/1.08 var(--serif,Georgia,serif); letter-spacing:-.035em; }
        .pf-concept .pc-card-name span { color:var(--accent); font-size:26px; }
        .pf-concept .pc-card-body p:not(.pc-kicker) { font-size:15px; line-height:1.55; margin:12px 0 0; color:var(--muted); }
        .pf-concept .pc-cred { display:grid; grid-template-columns:1.2fr 1fr; gap:40px; align-items:center; padding:34px 0; border-block:1px solid var(--rule); }
        .pf-concept .pc-cred p { color:var(--muted); font-size:15px; line-height:1.65; margin:0 0 14px; }
        .pf-concept .pc-textlink { color:var(--accent); font-size:14px; font-weight:600; text-decoration:none; }
        .pf-concept .pc-feature { display:grid; grid-template-columns:1.2fr 1fr; gap:36px; align-items:center; padding:24px; background:var(--surface); border:1px solid var(--rule); }
        .pf-concept .pc-feature-image { min-height:280px; background:#576b58 url('/images/forest-city-legacy-course.webp') center/cover no-repeat; }
        .pf-concept .pc-feature-copy { padding:10px 24px 10px 0; }
        .pf-concept .pc-feature-copy p:not(.pc-kicker) { color:var(--muted); font-size:15px; line-height:1.65; margin:16px 0 22px; }
        .pf-concept .pc-extra { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:22px; margin-top:42px; }
        .pf-concept .pc-extra a { border-top:1px solid var(--rule); padding:18px 0; text-decoration:none; font:400 25px/1.2 var(--serif,Georgia,serif); }
        .pf-concept .pc-extra a span { color:var(--accent); }
        .pf-concept .pc-footer { padding:32px 0 75px; border-top:1px solid var(--rule); color:var(--muted); font-size:13px; }
        .pf-concept .pc-footer a { color:var(--accent); }
        @media(max-width:900px) { .pf-concept .pc-shell { width:calc(100% - 44px); } .pf-concept .pc-nav { gap:14px; } .pf-concept .pc-hero-copy { padding:38px; } .pf-concept .pc-cred,.pf-concept .pc-feature { grid-template-columns:1fr; gap:22px; } .pf-concept .pc-feature-copy { padding:0 4px 8px; } }
        @media(max-width:600px) { .pf-concept .pc-shell { width:calc(100% - 30px); } .pf-concept .pc-header { flex-direction:column; align-items:stretch; gap:15px; padding:15px 0; } .pf-concept .pc-nav { gap:12px 16px; font-size:12px; } .pf-concept .pc-nav .pc-enquire { padding:9px 11px; } .pf-concept .pc-hero { min-height:490px; background-position:56% center; } .pf-concept .pc-hero-copy { padding:30px 22px; } .pf-concept h1 { font-size:clamp(43px,11vw,56px); } .pf-concept .pc-actions { display:grid; grid-template-columns:1fr; gap:8px; } .pf-concept .pc-action { min-height:48px; } .pf-concept .pc-section-title { display:block; } .pf-concept .pc-section-title p { margin-top:12px; } .pf-concept .pc-grid { grid-template-columns:1fr; gap:22px; } .pf-concept .pc-card-body { padding:20px; } .pf-concept .pc-feature { padding:14px; } .pf-concept .pc-feature-image { min-height:220px; } .pf-concept .pc-extra { grid-template-columns:1fr; gap:4px; } }
      `}</style>
      <div className="pc-shell">
        <div className="pc-preview">
          <span>Private concept · layout study only · live site unchanged</span>
          <fieldset className="pc-theme" aria-label="Compare colour scheme">
            <label><input id="pf-concept-ivory" type="radio" name="pf-concept-theme" defaultChecked /> Ivory</label>
            <label><input id="pf-concept-dark" type="radio" name="pf-concept-theme" /> Dark</label>
          </fieldset>
        </div>
        <header className="pc-header">
          <Link className="pc-brand" href="/" aria-label="PF EuroAsia homepage">
            <img src="/images/pf-gold-symbol.png" alt="" width={46} height={46} />
            <span className="pc-brand-name">Property Facilitators <small>EuroAsia</small></span>
          </Link>
          <nav className="pc-nav" aria-label="Concept navigation">
            <Link href="/spain-gateway">Spain</Link>
            <Link href="/asia-gateway">Malaysia &amp; Asia</Link>
            <Link href="/about">About</Link>
            <Link href="/es">ES</Link>
            <Link className="pc-enquire" href="/enquire">Enquire →</Link>
          </nav>
        </header>
        <section className="pc-hero" aria-labelledby="pc-headline">
          <div className="pc-hero-copy">
            <p className="pc-kicker">Spain · Europe · Asia · UAE</p>
            <h1 id="pc-headline">Choose your <em>direction.</em></h1>
            <p>Exceptional property, relocation and investment opportunities. One trusted international relationship.</p>
            <div className="pc-actions">
              <Link className="pc-action" href="/spain-gateway">Explore Spain <span>→</span></Link>
              <Link className="pc-action" href="/asia-gateway">Explore Malaysia &amp; Asia <span>→</span></Link>
            </div>
          </div>
        </section>
        <section className="pc-section" aria-labelledby="pc-destinations">
          <p className="pc-kicker">Where are you heading?</p>
          <div className="pc-section-title">
            <h2 id="pc-destinations">Two gateways. One connection.</h2>
            <p>From Marbella’s most exceptional homes to the next chapter of your life in Asia.</p>
          </div>
          <div className="pc-grid">
            <Link className="pc-card" href="/spain-gateway">
              <div className="pc-card-image pc-spain" role="img" aria-label="El Madroñal landscape" />
              <div className="pc-card-body">
                <p className="pc-kicker">01 · Costa del Sol</p>
                <h3 className="pc-card-name">Spain <span>→</span></h3>
                <p>Luxury property, new developments and more than 100 villa rentals.</p>
              </div>
            </Link>
            <Link className="pc-card" href="/asia-gateway">
              <div className="pc-card-image pc-asia" role="img" aria-label="Kuala Lumpur skyline" />
              <div className="pc-card-body">
                <p className="pc-kicker">02 · Malaysia and beyond</p>
                <h3 className="pc-card-name">Malaysia &amp; Asia <span>→</span></h3>
                <p>Residency, relocation, property and business opportunities.</p>
              </div>
            </Link>
          </div>
        </section>
        <section className="pc-cred" aria-labelledby="pc-about">
          <div>
            <p className="pc-kicker">Our approach</p>
            <h2 id="pc-about">One trusted relationship.</h2>
          </div>
          <div>
            <p>Meet Geoff Harding and our established network of property, relocation, legal and business specialists.</p>
            <Link className="pc-textlink" href="/about">Discover our network →</Link>
          </div>
        </section>
        <section className="pc-section" aria-labelledby="pc-forest">
          <p className="pc-kicker">Featured destination</p>
          <div className="pc-feature">
            <div className="pc-feature-image" role="img" aria-label="Forest City Legacy Golf Course" />
            <div className="pc-feature-copy">
              <h2 id="pc-forest">Discover Forest City.</h2>
              <p>Explore waterfront residences, championship golf and the area's special economic zone, within reach of Singapore.</p>
              <Link className="pc-textlink" href="/markets/malaysia/relocation/forest-city">Explore Forest City →</Link>
            </div>
          </div>
          <div className="pc-extra" aria-label="Other services">
            <Link href="/guides/mm2h-malaysia">Residency <span>→</span></Link>
            <Link href="/services/malaysia-company-formation">Company formation <span>→</span></Link>
            <Link href="/markets/sweden">Sweden <span>→</span></Link>
            <Link href="/travel/malaysia">Hotels &amp; travel <span>→</span></Link>
            <Link href="/#collaboration-network">Collaborators <span>→</span></Link>
            <Link href="/enquire">Private enquiry <span>→</span></Link>
          </div>
        </section>
        <footer className="pc-footer">
          <p>This concept explores visual hierarchy, not a fully rebuilt site. The proposed full homepage would retain our existing news, weather, multilingual navigation, Maya, partner details, international payments, and original site functionality.</p>
          <Link href="/">Return to the existing homepage →</Link>
        </footer>
      </div>
    </main>
  );
}
