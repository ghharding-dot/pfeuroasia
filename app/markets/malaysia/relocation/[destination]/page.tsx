import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "../../../../components/Footer";
import { Header } from "../../../../components/Header";
import destinations from "../destinations.json";
import styles from "../Relocation.module.css";

type Props = { params: Promise<{ destination: string }> };
async function getDestination({ params }: Props) {
  const { destination } = await params;
  return destinations.find(item => item.slug === destination) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const item = await getDestination(props);
  return { title: item.name + " relocation and MM2H | PF EuroAsia", description: item.intro,
    alternates: { canonical: "https://www.pfeuroasia.com/markets/malaysia/relocation/" + item.slug } };
}
export default async function DestinationPage(props: Props) {
  const item = await getDestination(props);
  const enquiry = "/asia-gateway/enquire?relocation=" + item.slug;
  return <main><Header enquireHref={enquiry} enquireLabel="Relocation enquiry" />
    <article className={styles.section}><div className="site-shell"><div className={styles.body}>
      <Link href="/markets/malaysia#relocation">Malaysia relocation destinations</Link>
      <p className="eyebrow">{item.setting}</p><h1>Relocating to {item.name}</h1><p>{item.intro}</p>
      <nav className={styles.actions} aria-label="Destination resources"><a href={'/relocation/' + item.slug + '.pdf'} download>Download the information sheet (PDF)</a><Link href={enquiry}>Discuss a move to {item.name}</Link></nav>
      <section><h2>Your MM2H route</h2><p>{item.route}</p><a href={item.sources[0][1]}>Read the ministry’s programme terms</a></section>
      <section id="plan-a-first-visit" style={{scrollMarginTop:"9rem"}}><h2>Plan a first visit</h2><p>{item.visit}</p></section>
      <section><h2>Property examples</h2><p>Use these examples to plan a shortlist. Ask us for current availability and pricing.</p><div className={styles.grid}>{item.homes.map(([title, detail]) => <div key={title} className={styles.card}><h3>{title}</h3><p>{detail}</p></div>)}</div></section>
      <section><h2>Before you commit</h2><p>{item.check}</p><Link href={enquiry}>Ask PF EuroAsia about {item.name}</Link></section>
      <section><h2>Further reading</h2><ul>{item.sources.slice(1).map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}</ul></section>
    </div></div></article><Footer /></main>;
}
