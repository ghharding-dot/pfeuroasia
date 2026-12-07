import Link from "next/link";
import phase2Styles from "../HomePhase2.module.css";

export function HomePhase2() {
  return (
    <section className={phase2Styles.gatewayHero} aria-labelledby="gateway-heading">
      <div className={phase2Styles.gatewayOverlay} />
      <div className={`site-shell ${phase2Styles.gatewayInner}`}>
        <div className={phase2Styles.gatewayIntro}>
          <div>
            <p className="eyebrow light">Spain · Europe · Asia · UAE · One trusted network</p>
            <h1 id="gateway-heading">
              Choose your direction.
              <em>We can guide you through the journey.</em>
              <span className={phase2Styles.gatewayPromise}>
                But ultimately, go where you’re treated best.
              </span>
            </h1>
          </div>
          <div className={phase2Styles.gatewayServices}>
            <p>
              Property to sell or buy, a change of residence or a new location.
              We can guide you through the journey, be it Spain, Europe, Asia or the UAE.
            </p>
            <p>
              Luxury property &amp; developments <span>·</span> 100+ rental villas
              <span>·</span> Malaysia residency &amp; company formation
              <span>·</span> International currency transfers
            </p>
            <strong>Select your direction below.</strong>
          </div>
        </div>

        <div className={`${phase2Styles.gatewayCards} ${phase2Styles.weightedCards}`}>
          <Link
            className={`${phase2Styles.gatewayCard} ${phase2Styles.spainPath}`}
            href="/spain-gateway"
          >
            <div className={phase2Styles.cardOverlay} />
            <div className={phase2Styles.cardTopline}>
              <span>01</span>
              <span>Spain · Costa del Sol</span>
            </div>
            <div className={phase2Styles.gatewayCardCopy}>
              <span className={phase2Styles.pathLabel}>Spain Gateway</span>
              <h2>Spain</h2>
              <p className={phase2Styles.cardLead}>
                Luxury homes, developments &amp; villa rentals.
              </p>
              <p>
                Buy, invest or rent along the Costa del Sol, with personal
                support in Marbella, Benahavís, La Zagaleta and El Madroñal.
              </p>
              <ul className={phase2Styles.cardHighlights} aria-label="Spain services">
                <li>Luxury properties for sale</li>
                <li>New developments &amp; investment residences</li>
                <li><b>100+ luxury villas to rent</b></li>
              </ul>
              <strong>Explore Spain</strong>
            </div>
          </Link>

          <Link
            className={`${phase2Styles.gatewayCard} ${phase2Styles.aboutPath}`}
            href="/about"
          >
            <div className={phase2Styles.cardOverlay} />
            <div className={phase2Styles.cardTopline}>
              <span>02</span>
              <span>Our network</span>
            </div>
            <div className={phase2Styles.gatewayCardCopy}>
              <span className={phase2Styles.pathLabel}>PF EuroAsia</span>
              <h2>About Us</h2>
              <p className={phase2Styles.cardLead}>
                Your trusted connection.
              </p>
              <p>
                Meet Geoff Harding and the trusted professionals behind our international network.
              </p>
              <strong>About us</strong>
            </div>
          </Link>

          <div className={`${phase2Styles.gatewayCard} ${phase2Styles.asiaPath}`}>
            <div className="pf-malaysia-home-slides" aria-hidden="true">
              <div className="pf-malaysia-home-slide pf-malaysia-home-island" />
              <div className="pf-malaysia-home-slide pf-malaysia-home-golf" />
              <div className="pf-malaysia-home-slide pf-malaysia-home-kl" />
            </div>
            <style>{`
              .pf-malaysia-home-slides { position:absolute; inset:0; z-index:-2; overflow:hidden; background:#0d1214; pointer-events:none; }
              .pf-malaysia-home-slide { position:absolute; inset:0; background-position:center; background-size:cover; background-repeat:no-repeat; opacity:0; animation:pf-malaysia-home-rotate 18s linear infinite; }
              .pf-malaysia-home-island { background-image:url('/images/Emerald%20bay%20pkl.jpg'); opacity:1; animation-delay:0s; }
              .pf-malaysia-home-golf { background-image:url('https://photo.golfasian.com/golf-courses/forest-city-legacy/Forest%20City%20Golf%20Resort%2001.jpg'),url('/images/Emerald%20bay%20pkl.jpg'); animation-delay:6s; }
              .pf-malaysia-home-kl { background-image:url('/images/kl%20BACK%20GORUND.avif'); animation-delay:12s; }
              @keyframes pf-malaysia-home-rotate { 0% { opacity:0; } 5.555% { opacity:1; } 33.333% { opacity:1; } 38.889%,100% { opacity:0; } }
              .pf-malaysia-home-slides:hover .pf-malaysia-home-slide,
              div:focus-within > .pf-malaysia-home-slides .pf-malaysia-home-slide { animation-play-state:paused; }
              @media(prefers-reduced-motion:reduce) { .pf-malaysia-home-slide { animation:none; } .pf-malaysia-home-island { opacity:1; } }
            `}</style>
            <div className={phase2Styles.cardOverlay} />
            <div className={phase2Styles.cardTopline}>
              <span>03</span>
              <span>Malaysia · Wider Asia</span>
            </div>
            <div className={phase2Styles.gatewayCardCopy}>
              <span className={phase2Styles.pathLabel}>Malaysia &amp; Asia Gateway</span>
              <h2>Malaysia <em>&amp; Asia</em></h2>
              <p className={phase2Styles.cardLead}>
                Residency, relocation &amp; business setup.
              </p>
              <p>
                Plan your move from Europe: compare residency routes,
                tax-residence considerations and company formation. Explore waterfront homes, golf residences and city properties in Malaysia.
              </p>
              <ul className={phase2Styles.cardHighlights} aria-label="Malaysia and Asia services">
                <li>Malaysia residency &amp; relocation</li>
                <li>Malaysia &amp; Labuan company formation</li>
                <li>Tax residence &amp; living-cost guidance</li>
              </ul>
              <div className={phase2Styles.asiaActions}>
                <Link href="/asia-gateway">Explore Malaysia &amp; Asia</Link>
                <Link href="/travel/malaysia">Hotels &amp; Travel</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
