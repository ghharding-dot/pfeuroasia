import Link from "next/link";
import { ForestCitySpotlightLinks } from "./ForestCitySpotlightLinks";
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

        <section className={phase2Styles.forestCitySpotlight} aria-labelledby="forest-city-spotlight-heading">
          <div className={phase2Styles.spotlightIntro}>
            <figure className={phase2Styles.spotlightMap}>
              <div className={phase2Styles.spotlightMapImage}>
                <img src="/images/forest-city-singapore-satellite.webp" alt="Satellite view with southern Johor to the north, Singapore to the south and Forest City on the Malaysian side of the western strait." width={1600} height={708} loading="lazy" decoding="async" />
                <div className={phase2Styles.spotlightHeading}>
                  <p>Johor · Malaysia</p>
                  <h2 id="forest-city-spotlight-heading">Did you know?</h2>
                </div>
                <span className={phase2Styles.spotlightJohor} aria-hidden="true">Southern Johor</span>
                <span className={phase2Styles.spotlightSingapore} aria-hidden="true">Singapore</span>
                <span className={phase2Styles.spotlightForestCity} aria-hidden="true"><i />Forest City</span>
              </div>
              <figcaption className={phase2Styles.spotlightCredit}>
                <a href="https://esa-worldcover.org/en/data-access">© ESA WorldCover project 2021</a> · Modified Copernicus Sentinel data (2021), processed by the ESA WorldCover consortium. Cropped and annotated · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
              </figcaption>
            </figure>
            <p className={phase2Styles.spotlightCopy}>
              Forest City puts Singapore Changi Airport about an hour away by road via the Tuas Second Link,
              before any delays at the border. It is also a designated Special Financial Zone within the
              wider Johor–Singapore Special Economic Zone.
              {" "}<Link href="/markets/malaysia/relocation/forest-city">Explore Forest City in Johor <span aria-hidden="true">→</span></Link>
            </p>
          </div>
          <ForestCitySpotlightLinks>
            <li>
              <Link href="/markets/malaysia#forest-city-singapore">
                <strong>Changi Airport: about an hour by road</strong>
                <span>Take the Tuas Second Link via western Singapore. Allow extra time for immigration and traffic.</span>
                <span><b>New rail option:</b> The Johor Bahru–Singapore RTS Link targets February 2027, subject to safety and regulatory approvals. The train ride from Bukit Chagar to Woodlands North will take about five minutes.</span>
              </Link>
            </li>
            <li>
              <Link href="/markets/malaysia/relocation/forest-city">
                <strong>10-year MM2H pass</strong>
                <span>A renewable long-stay route for eligible applicants who buy a qualifying home and meet programme rules.</span>
              </Link>
            </li>
            <li>
              <Link href="/markets/malaysia/relocation/forest-city#plan-a-first-visit">
                <strong>Plan a Forest City visit</strong>
                <span>Compare an island apartment and a golf villa, and see what to check on your first trip.</span>
              </Link>
            </li>
            <li>
              <Link href="/markets/malaysia#forest-city-golf">
                <strong>Waterfront homes and golf</strong>
                <span>Compare island apartments and mainland golf residences. The resort has two 18-hole championship courses.</span>
              </Link>
            </li>
          </ForestCitySpotlightLinks>
        </section>

        <div className={`${phase2Styles.gatewayCards} ${phase2Styles.weightedCards}`}>
          <Link
            className={`${phase2Styles.gatewayCard} ${phase2Styles.spainPath}`}
            href="/spain-gateway"
          >
            <div className={phase2Styles.cardSlides} aria-hidden="true">
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.spainPuertoBanus}`} />
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.spainSierraNevada}`} />
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.spainMadronal}`} />
            </div>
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
            <div className={phase2Styles.cardSlides} aria-hidden="true">
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.asiaIsland}`} />
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.asiaGolf}`} />
              <div className={`${phase2Styles.cardSlide} ${phase2Styles.asiaKualaLumpur}`} />
            </div>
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
                <Link className={phase2Styles.forestCityAction} href="/markets/malaysia#discover-forest-city">
                  Forest City &amp; Special Economic Zone Packages
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
