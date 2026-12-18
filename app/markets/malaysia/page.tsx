import destinations from "./relocation/destinations.json";
import relocationStyles from "./relocation/Relocation.module.css";
import Image from "next/image";
import { MalaysiaPropertyGuideDownload } from "../../components/MalaysiaPropertyGuideDownload";
import Link from "next/link";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { TopicPathway } from "../../components/TopicPathway";
import {
  PublicPropertyCarousel,
  type PublicPropertySlide,
} from "../../components/PublicPropertyCarousel";
import {
  imageObjectPosition,
  normalizePropertyMarket,
  propertyTypeLabel,
  readProperties,
} from "../../lib/propertyStore";
import { MalaysiaCostAndVisit } from "./MalaysiaCostAndVisit";
import { MalaysiaVideos } from "../../components/MalaysiaVideos";

export const dynamic = "force-dynamic";

async function getMalaysiaPropertySlides(): Promise<PublicPropertySlide[]> {
  try {
    const properties = await readProperties();
    return properties
      .filter(
        (property) =>
          property.status === "published" &&
          (normalizePropertyMarket(property.market) === "malaysia" ||
            normalizePropertyMarket(property.market) === "asia") &&
          (property.visibility === "teaser" || property.visibility === "public") &&
          property.publicImageApproved === true &&
          Boolean(property.image),
      )
      .map((property) => {
        const isTeaser = property.visibility === "teaser";
        return {
          id: property.id,
          reference: property.reference,
          image: property.image,
          secondaryImage: property.secondaryImage,
          thirdImage: property.thirdImage,
          fourthImage: property.fourthImage,
          imagePosition: imageObjectPosition(property.imagePosition),
          title:
            property.publicTitle ||
            (isTeaser ? "Private Malaysia property opportunity" : property.title),
          location:
            property.publicLocation ||
            (isTeaser ? "Malaysia" : property.location),
          visibility: property.visibility as "teaser" | "public",
          accessLevel: property.accessLevel,
          price:
            property.visibility === "public"
              ? property.price || "Price on application"
              : undefined,
          priceTo:
            property.visibility === "public" && property.listingType === "new-development"
              ? property.priceTo
              : undefined,
          builtSize: property.builtSize || undefined,
          builtSizeTo: property.builtSizeTo || undefined,
          bedrooms: property.bedrooms || undefined,
          bedroomsTo: property.bedroomsTo || undefined,
          bathrooms: property.bathrooms || undefined,
          bathroomsTo: property.bathroomsTo || undefined,
          terraces: property.terraces || undefined,
          amenities: property.amenities || undefined,
          description: property.visibility === "public" ? property.description || undefined : undefined,
          country: property.country || (property.market === "malaysia" ? "Malaysia" : undefined),
          setting: property.setting || undefined,
          views: property.views || undefined,
          yearOfConstruction: property.yearOfConstruction || undefined,
          developer: property.developer || undefined,
          salesAgent: property.salesAgent || property.listingPartnerName || undefined,
          propertyType:
            property.listingType === "new-development"
              ? `New build · ${propertyTypeLabel(property.propertyType)}`
              : propertyTypeLabel(property.propertyType),
        };
      });
  } catch (error) {
    console.error("malaysia-property-carousel-unavailable", error);
    return [];
  }
}

export default async function MalaysiaPage() {
  const malaysiaPropertySlides = await getMalaysiaPropertySlides();

  return <main>
    <Header enquireHref="/asia-gateway/enquire" enquireLabel="Asia enquiry" />

    <section className="malaysia-split-hero">
      <div className="malaysia-split-images" aria-hidden="true">
        <div className="malaysia-city-panel"><Image src="/images/kl%20BACK%20GORUND.avif" alt="" width={2016} height={3000} priority sizes="(max-width: 760px) 100vw, 50vw" /></div>
        <div className="malaysia-island-panel"><Image src="/images/Emerald%20bay%20pkl.jpg" alt="" width={2048} height={1365} priority sizes="(max-width: 760px) 100vw, 50vw" /></div>
      </div>
      <div className="malaysia-split-shade" />
      <div className="site-shell malaysia-split-copy">
        <p className="eyebrow light">Malaysia · City & lifestyle</p>
        <h1>Super city to beautiful beaches and islands.</h1>
        <p className="malaysia-split-line">There&apos;s more to Malaysia.</p>
        <p className="malaysia-split-intro">From Kuala Lumpur&apos;s international business, property and connectivity to tropical islands and coastal living, Malaysia combines opportunity with an exceptional quality of life.</p>
        <div className="malaysia-split-actions">
          <Link className="button button-gold" href="/asia-gateway/enquire">Explore Malaysia <span>→</span></Link>
          <a className="text-link light-link" href="#malaysia-opportunities">See property opportunities <span>→</span></a>
        </div>
      </div>
    </section>

    <section id="discover-forest-city" className={relocationStyles.section} aria-labelledby="forest-city-heading">
      <div className="site-shell">
        <p className="eyebrow">PF EuroAsia · Johor · Malaysia</p>
        <h2 id="forest-city-heading">Discover Forest City.<br />A new chapter for southern Malaysia.</h2>
        <p style={{maxWidth:"52rem"}}>International golf, waterfront homes and two gateways to Singapore. With a dedicated Special Financial Zone, the wider Johor–Singapore Special Economic Zone and new international hospitality investment, Forest City deserves a fresh look as a place to live, retire or establish a Malaysian base.</p>
        <div className={relocationStyles.grid}>
          <article id="forest-city-golf" className={relocationStyles.card} style={{scrollMarginTop:"9rem"}}>
            <figure style={{margin:0}}>
              <div role="img" aria-label="Aerial view of the Jack Nicklaus Legacy Course at Forest City Golf Resort, with sweeping fairways, sand bunkers, waterways and surrounding mangroves" style={{width:"100%",aspectRatio:"3 / 2",backgroundColor:"#e9e5d8",backgroundImage:'url("https://fcgolfresort.com/wp-content/uploads/2019/08/DJI_0128-HDR-1024x682-1.jpg"), url("https://photo.golfasian.com/golf-courses/forest-city-legacy/Forest%20City%20Golf%20Resort%2001.jpg")',backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"}} />
              <figcaption style={{fontSize:".72rem",lineHeight:1.4}}>Jack Nicklaus Legacy Course · aerial view of Forest City Golf Resort. Photography: <a href="https://fcgolfresort.com/forest-city-golf-resort-desert-golf-in-malaysias-johor-bahru/" target="_blank" rel="noreferrer">Forest City Golf Resort</a> / <a href="https://www.golfasian.com/golf-courses/malaysia-golf-courses/johor/forest-city-golf-resort-legacy-course/" target="_blank" rel="noreferrer">Golfasian</a>.</figcaption>
            </figure>
            <p className="eyebrow" style={{marginTop:"1rem"}}>01 · Golf &amp; lifestyle</p>
            <h3>36 holes of championship golf</h3>
            <p>Two 18-hole courses: the Jack Nicklaus Legacy and Liang Guokun Classic. Discover the five-star golf hotel, clubhouse, driving range, practice facilities and nearby golf villas, separately from the residential island.</p>
            <a href="https://forestcity.com.my/en/golf" target="_blank" rel="noreferrer">Explore the courses and official golf photography <span>→</span></a>
          </article>
          <article id="forest-city-singapore" className={relocationStyles.card} style={{scrollMarginTop:"9rem"}}>
            <figure style={{margin:0}}>
              <div role="img" aria-label="Johor Bahru–Singapore RTS Link connecting Bukit Chagar and Woodlands North" style={{position:"relative",width:"100%",aspectRatio:"3 / 2",overflow:"hidden",background:"#e8e4d7"}}>
                <svg viewBox="0 0 600 400" aria-hidden="true" style={{display:"block",width:"100%",height:"100%"}}>
                  <rect width="600" height="400" fill="#e9e5d8" />
                  <path d="M0 130 Q165 120 305 174 T600 158 L600 290 Q450 260 296 274 T0 262Z" fill="#a3c8cc" />
                  <text x="30" y="46" fontFamily="Georgia, serif" fontSize="27" fill="#233b38">Johor Bahru · Malaysia</text>
                  <text x="570" y="365" textAnchor="end" fontFamily="Georgia, serif" fontSize="27" fill="#233b38">Woodlands · Singapore</text>
                  <path d="M130 105 L225 180 L375 230 L470 310" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
                  <path d="M130 105 L225 180 L375 230 L470 310" fill="none" stroke="#927344" strokeWidth="8" strokeLinecap="round" />
                  <circle cx="130" cy="105" r="13" fill="#233b38" stroke="white" strokeWidth="4" />
                  <circle cx="470" cy="310" r="13" fill="#233b38" stroke="white" strokeWidth="4" />
                  <text x="155" y="110" fontSize="19" fill="#233b38">Bukit Chagar</text>
                  <text x="447" y="316" textAnchor="end" fontSize="19" fill="#233b38">Woodlands North</text>
                  <rect x="198" y="198" width="204" height="46" rx="8" fill="#233b38" />
                  <text x="300" y="227" textAnchor="middle" fontSize="21" fill="white">RTS · 5 minutes</text>
                  <text x="30" y="390" fontSize="12" fill="#536a66">Route schematic · not to scale</text>
                </svg>
                <div aria-hidden="true" style={{position:"absolute",inset:0,backgroundImage:'url("https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Johor_Bahru-Singapore_RTS_Link_Bridge_2025.jpg/960px-Johor_Bahru-Singapore_RTS_Link_Bridge_2025.jpg"), url("https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Johor_Bahru-Singapore_RTS_Link_Bridge_2025.jpg/960px-Johor_Bahru-Singapore_RTS_Link_Bridge_2025.jpg")',backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"}} />
              </div>
              <figcaption style={{fontSize:".72rem",lineHeight:1.4}}>Johor–Singapore RTS Link · <a href="https://commons.wikimedia.org/wiki/File:Johor_Bahru-Singapore_RTS_Link_Bridge_2025.jpg" target="_blank" rel="noreferrer">View original bridge photograph (MapStaringEnthusiast, CC0)</a></figcaption>
            </figure>
            <p className="eyebrow" style={{marginTop:"1rem"}}>02 · Singapore connectivity</p>
            <div style={{marginTop:"0.5rem",padding:"1rem",border:"1px solid #d5c9b3",background:"#faf9f5"}}>
              <p style={{margin:0,fontWeight:700,fontSize:"1.05rem",color:"#755724"}}>Singapore Changi Airport · approximately one hour by car</p>
              <p style={{margin:".45rem 0 0",fontSize:".875rem"}}>A major advantage for international travellers: road access via the Second Link, with onward flights worldwide. The drive can be under an hour in favourable conditions; allow extra time for immigration, border queues and traffic.</p>
            </div>
            <h3>Two road crossings. A new rail link.</h3>
            <p>Forest City is well placed for the Second Link into Tuas, western Singapore. The main Causeway links central Johor Bahru to Woodlands. From Bukit Chagar, the forthcoming RTS Link will connect to Woodlands North and Singapore&apos;s MRT network, with an approximately five-minute train journey across the strait.</p>
            <p><small>Passenger services are targeted for February 2027, subject to safety certification and final approvals. Travel to the station and immigration time are additional.</small></p>
            <a href="https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/10/news-releases/grantors-informed-rts-link-service-targeted-feb-2027.html" target="_blank" rel="noreferrer">RTS Link official update <span>→</span></a>
          </article>
          <article className={relocationStyles.card}>
            <figure style={{margin:0}}>
              <Image src="/images/jw-marriott-johor-bahru.webp" alt="JW Marriott Hotel Johor Bahru lobby rendering" width={960} height={640} sizes="(max-width: 760px) 100vw, 33vw" style={{width:"100%",height:"auto",aspectRatio:"3 / 2",objectFit:"cover"}} />
              <figcaption style={{fontSize:".72rem",lineHeight:1.4}}>JW Marriott Johor Bahru · lobby rendering</figcaption>
            </figure>
            <p className="eyebrow" style={{marginTop:"1rem"}}>03 · Regional investment</p>
            <h3>International confidence in Johor</h3>
            <p>YTL Hotels&apos; JW Marriott Johor Bahru opened in December 2026. Its central location offers an alternative base for a Forest City inspection visit. The Johor–Singapore Special Economic Zone and Forest City Special Financial Zone add to the region&apos;s evolving business and investment proposition.</p>
            <a href="https://www.marriott.com/en-us/hotels/jhbjw-jw-marriott-hotel-johor-bahru/overview/" target="_blank" rel="noreferrer">Discover JW Marriott Johor Bahru <span>→</span></a>
          </article>
        </div>
        <div style={{background:"#fff",border:"1px solid #d5c9b3",borderTop:"3px solid #927344",padding:"clamp(1.3rem,3vw,2.4rem)"}}>
          <p className="eyebrow">Malaysia My Second Home · Forest City</p>
          <h2>Make Forest City your second home.</h2>
          <p>Explore the dedicated renewable ten-year MM2H programme, waterfront apartments and golf residences. The current fixed-deposit requirement starts at US$32,000 for applicants aged 50 and above, or US$65,000 for ages 21–49. A qualifying developer-direct home purchase and other programme conditions apply.</p>
          <p>PF EuroAsia can help you compare homes, plan your inspection visit and connect with licensed local MM2H specialists.</p>
          <div className={relocationStyles.actions}>
            <Link className="button button-dark" href="/markets/malaysia/relocation/forest-city">Explore the Forest City MM2H programme <span>→</span></Link>
            <Link className="button button-gold" href="/asia-gateway/enquire?destination=forest-city">Register your interest <span>→</span></Link>
          </div>
          <small>Programme terms and property eligibility are subject to official approval. Regional investment does not guarantee property returns. <a href="https://www.mm2h.gov.my/category/sez" target="_blank" rel="noreferrer">Official MM2H terms</a> · <a href="https://forestcity.com.my/en/policies" target="_blank" rel="noreferrer">Forest City incentives</a>.</small>
        </div>
      </div>
    </section>

    <section id="relocation" className={relocationStyles.section}><div className="site-shell">
      <p className="eyebrow">Malaysia My Second Home</p>
      <h2>Where would you live in Malaysia?</h2>
      <p>Explore three places to put down roots, with MM2H information, homes to compare and a guide to your first visit.</p>
      <div className={relocationStyles.grid}>{destinations.map(item =>
        <article className={relocationStyles.card} key={item.slug}><p className="eyebrow">{item.setting}</p><h3>{item.name}</h3>
          <p>{item.intro}</p><Link href={"/markets/malaysia/relocation/" + item.slug}>Explore {item.name}</Link>
        </article>)}</div>
    </div></section>
    <section className="market-landing-intro section-pad"><div className="site-shell narrow-grid"><p className="eyebrow">Spain made closer</p><div><h2>Local representation across borders.</h2><p>For clients based in Malaysia, we provide an accountable presence in Spain—qualifying opportunities, arranging focused visits, coordinating advisers and representing the client through the commercial process.</p></div></div></section>

    <MalaysiaPropertyGuideDownload />

    <MalaysiaVideos />

    <section className="malaysia-services section-pad">
      <div className="site-shell">
        <p className="eyebrow light">PF EuroAsia recommends · YTL Hotels</p>
        <div className="area-feature-grid hotel-recommendation-grid">
          <article className="hotel-recommendation-card">
            <div className="hotel-recommendation-image">
              <Image src="/images/Ritz%20CARLTON.webp" alt="The Ritz-Carlton, Kuala Lumpur" fill sizes="(max-width: 620px) 100vw, 33vw" />
              <div className="hotel-recommendation-shade" />
              <div className="hotel-recommendation-number">01</div>
              <div className="hotel-recommendation-title">
                <span>Refined city stay</span>
                <h2>The Ritz-Carlton,<br />Kuala Lumpur</h2>
              </div>
            </div>
            <div className="hotel-recommendation-copy">
              <p>Our preferred Kuala Lumpur choice for a refined five-star stay, with a quieter luxury atmosphere, award-winning dining and spa facilities.</p>
              <a className="text-link light-link" href="https://www.ytlhotels.com/hotels-and-resorts/malaysia/the-ritz-carlton/" target="_blank" rel="noreferrer">View at YTL Hotels <span>→</span></a>
            </div>
          </article>
          <article className="hotel-recommendation-card">
            <div className="hotel-recommendation-image">
              <Image src="/images/JW%20Marriott%20STREET.jpg" alt="JW Marriott Kuala Lumpur" fill sizes="(max-width: 620px) 100vw, 33vw" />
              <div className="hotel-recommendation-shade" />
              <div className="hotel-recommendation-number">02</div>
              <div className="hotel-recommendation-title">
                <span>Central Kuala Lumpur</span>
                <h2>JW Marriott<br />Kuala Lumpur</h2>
              </div>
            </div>
            <div className="hotel-recommendation-copy">
              <p>Our city-centre recommendation for visitors who want to be close to Kuala Lumpur&apos;s business, shopping, dining and social districts.</p>
              <a className="text-link light-link" href="https://www.ytlhotels.com/hotels-and-resorts/malaysia/jw-marriott/" target="_blank" rel="noreferrer">View at YTL Hotels <span>→</span></a>
            </div>
          </article>
          <article className="hotel-recommendation-card">
            <div className="hotel-recommendation-image">
              <Image src="/images/jw-marriott-johor-bahru.webp" alt="JW Marriott Hotel Johor Bahru lobby rendering" fill sizes="(max-width: 620px) 100vw, 33vw" />
              <div className="hotel-recommendation-shade" />
              <div className="hotel-recommendation-number">03</div>
              <div className="hotel-recommendation-title">
                <span>Southern Malaysia</span>
                <h2>JW Marriott Hotel<br />Johor Bahru</h2>
              </div>
            </div>
            <div className="hotel-recommendation-copy">
              <p>YTL Hotels opened its Johor Bahru hotel on 1 December 2026. Its city-centre location makes a convenient base for visits to Forest City.</p>
              <a className="text-link light-link" href="https://www.marriott.com/en-us/hotels/jhbjw-jw-marriott-hotel-johor-bahru/overview/" target="_blank" rel="noreferrer">View at Marriott <span>→</span></a>
            </div>
          </article>
          <article className="hotel-recommendation-card">
            <div className="hotel-recommendation-image">
              <Image src="/images/Emerald%20bay%20pkl.jpg" alt="Pangkor Laut Resort and Emerald Bay" fill sizes="(max-width: 620px) 100vw, 33vw" />
              <div className="hotel-recommendation-shade" />
              <div className="hotel-recommendation-number">04</div>
              <div className="hotel-recommendation-title">
                <span>Private island retreat</span>
                <h2>Pangkor Laut<br />Resort</h2>
              </div>
            </div>
            <div className="hotel-recommendation-copy">
              <p>Our recommended retreat: an island setting in Perak for privacy, nature and relaxation when the trip is about switching off rather than staying in the city.</p>
              <a className="text-link light-link" href="https://www.ytlhotels.com/hotels-and-resorts/malaysia/" target="_blank" rel="noreferrer">Explore Pangkor Laut at YTL Hotels <span>→</span></a>
            </div>
          </article>
          <article className="hotel-recommendation-card">
            <div className="hotel-recommendation-image">
              <Image src="/images/majestic-hotel-kuala-lumpur.jpg" alt="The Majestic Hotel Kuala Lumpur heritage entrance" fill sizes="(max-width: 620px) 100vw, 50vw" />
              <div className="hotel-recommendation-shade" />
              <div className="hotel-recommendation-number">05</div>
              <div className="hotel-recommendation-title">
                <span>Heritage city stay</span>
                <h2>The Majestic Hotel<br />Kuala Lumpur</h2>
              </div>
            </div>
            <div className="hotel-recommendation-copy">
              <p>A restored Kuala Lumpur landmark in the YTL Hotels portfolio, combining the character of its historic Majestic Wing with a city stay.</p>
              <a className="text-link light-link" href="https://www.ytlhotels.com/hotels-and-resorts/malaysia/autograph-collection/" target="_blank" rel="noreferrer">View at YTL Hotels <span>→</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="china-contact section-pad"><div className="site-shell china-contact-grid"><div><p className="eyebrow">Residency & company formation</p><h2>Build a base<br />in Malaysia.</h2></div><div><p>For international entrepreneurs and families, we coordinate Malaysia and Labuan company formation, work-permit and residency conversations with established local specialists.</p><div className="channel-tags"><span>Malaysia company</span><span>Labuan company</span><span>Residency options</span></div><Link className="button button-dark" href="/guides/malaysia-residency-options">Compare residency options <span>→</span></Link><br /><br /><Link className="text-link" href="/services/malaysia-company-formation">Explore Malaysia company formation <span>→</span></Link><br /><br /><Link className="text-link" href="/guides/buying-property-in-malaysia-as-a-foreigner">Read the foreign-buyer property guide <span>→</span></Link><br /><br /><Link className="text-link" href="/guides/cost-of-living-malaysia-vs-spain">Compare living costs with Spain <span>→</span></Link></div></div></section>
    <section className="malaysia-services section-pad"><div className="site-shell"><p className="eyebrow light">How we connect the markets</p><div className="area-feature-grid"><article><span>01</span><h2>Private clients</h2><p>Spanish acquisition advice built around lifestyle, residency plans and long-term ownership.</p></article><article><span>02</span><h2>Professional partners</h2><p>A Spain-side brokerage relationship for trusted agents, advisers and family offices in Asia.</p></article><article><span>03</span><h2>Cross-border coordination</h2><p>One point of contact to organise property, legal, tax and relocation workstreams.</p></article></div></div></section>

    <TopicPathway
      title="Plan the Malaysian base in the right order."
      intro="Start with the reason for moving or investing, then connect residency, property, living costs and any company structure around the same facts."
      links={[
        { label: "Relocation", title: "Malaysia residency options", description: "Compare long-stay, remote-work, employment and business-led routes.", href: "/guides/malaysia-residency-options" },
        { label: "Property", title: "Foreign-buyer property guide", description: "Understand state approval, thresholds, title restrictions and due diligence.", href: "/guides/buying-property-in-malaysia-as-a-foreigner" },
        { label: "Living", title: "Malaysia vs Spain living costs", description: "Compare the household budget, including schools, healthcare and travel.", href: "/guides/cost-of-living-malaysia-vs-spain" },
        { label: "Company", title: "Malaysia company formation", description: "Choose a structure that fits the real customers, people and operations.", href: "/services/malaysia-company-formation" },
      ]}
    />

    <section className="kl-opportunities section-pad" id="malaysia-opportunities">
      <div className="site-shell">
        <div className="kl-heading">
          <div>
            <p className="eyebrow">Kuala Lumpur property</p>
            <h2>Selected opportunities.<br />Direct local access.</h2>
          </div>
          <div>
            <p>We provide access to selected new developments across Kuala Lumpur, with opportunities in the wider portfolio from approximately <strong>US$150,000</strong>.</p>
            <Link className="text-link" href="/asia-gateway/enquire">Request current opportunities <span>→</span></Link>
          </div>
        </div>

        <article className="kl-feature">
          <div className="kl-feature-image">
            <img src="/images/kl-armani-skyline.webp" alt="Artist's impression showing Armani Hallson KLCC within the Kuala Lumpur skyline" />
            <span>Artist&apos;s impression</span>
          </div>
          <div className="kl-feature-copy">
            <p className="eyebrow">Featured development</p>
            <h3>Armani Hallson KLCC</h3>
            <p>A freehold development on Jalan Ampang, positioned approximately 300 metres from KLCC and designed around panoramic city views, flexible SOHO and SOVO layouts and elevated lifestyle facilities.</p>
            <ul>
              <li>Central KLCC location</li>
              <li>Freehold tenure</li>
              <li>Layouts from 406 to 1,182 sq ft</li>
              <li>Rooftop pools, gyms, sky lounge and viewing deck</li>
              <li>Scheduled completion in 2029</li>
            </ul>
            <small>Availability, specifications and prices are subject to confirmation. Full details are provided privately.</small>
            <div className="kl-feature-actions">
              <Link className="button button-gold" href="/malaysia-property-developments/armani-hallson-klcc">View full development <span>→</span></Link>
              <Link className="text-link light-link" href="/asia-gateway/enquire?development=armani-hallson-klcc">Request information <span>→</span></Link>
            </div>
          </div>
        </article>

        <div className="kl-gallery">
          <figure><img src="/images/kl-armani-arrival.webp" alt="Artist's impression of the Armani Hallson KLCC arrival and drop-off" /><figcaption><span>01</span>Arrival</figcaption></figure>
          <figure><img src="/images/kl-armani-rooftop.webp" alt="Artist's impression of Armani Hallson KLCC rooftop facilities" /><figcaption><span>02</span>Rooftop facilities</figcaption></figure>
          <figure><img src="/images/kl-armani-pool.webp" alt="Artist's impression of the level 76 pool deck overlooking the Petronas Towers" /><figcaption><span>03</span>KLCC pool deck</figcaption></figure>
          <figure><img src="/images/kl-armani-gym.webp" alt="Artist's impression of the sky gym overlooking Kuala Lumpur" /><figcaption><span>04</span>Sky gym</figcaption></figure>
        </div>
        <p className="kl-image-note">All development imagery shown is an artist&apos;s impression supplied for marketing purposes.</p>
      </div>
    </section>

    <PublicPropertyCarousel
      slides={malaysiaPropertySlides}
      variant="asia"
      eyebrow="Asia property collection"
      heading="Explore current opportunities."
      emphasis="Cities, beaches, islands and selected developments across Asia."
      summary="Approved Asian listings submitted through the PF EuroAsia collaboration network, with location, size, views, build status, developer and local sales representation shown clearly."
      emptyMessage="Our Asia collaborators can upload and submit developments and individual properties through the secure PF EuroAsia approval system. Approved opportunities will appear here."
      headingId="malaysia-property-carousel-heading"
      directPublicListings
    />

    <section className="china-contact section-pad"><div className="site-shell china-contact-grid"><div><p className="eyebrow">Serving wider Asia</p><h2>Malaysia first.<br />China ready.</h2></div><div><p>Malaysia provides the operational bridge, while mainland China requires a different communication approach. China enquiries should use email, WeChat or the secure enquiry form rather than relying on WhatsApp.</p><div className="channel-tags"><span>Email</span><span>WeChat</span><span>Secure form</span></div><Link className="button button-dark" href="/asia-gateway/enquire">Contact the Asia desk <span>→</span></Link></div></div></section>

    <MalaysiaCostAndVisit />

    <Footer />
  </main>;
}
