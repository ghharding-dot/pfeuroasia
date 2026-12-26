"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "../lib/submitEnquiry";
import { trackEvent } from "../lib/analytics";
import styles from "./EuroAsiaConcierge.module.css";
import { ConciergeVoice } from "./ConciergeVoice";

type Source = {label:string;url:string};
type Message = {role:"user"|"assistant";text:string;sources?:Source[]};
const journeys = {
  sale: { title: "Property for sale", topic: "buy", greeting: "Hello, I’m Maya. Let’s find your property in Spain. What is your approximate budget, and which area interests you?", suggestions: ["A villa in Marbella", "La Zagaleta or El Madroñal", "New developments in Spain"] },
  rental: { title: "Luxury rentals", topic: "luxury-rental", greeting: "Hello, I’m Maya. I can help with a selection from over 100 luxury villas along the Costa del Sol. What dates do you have in mind, how many guests, and what is your approximate budget?", suggestions: ["Help me choose a rental area", "I’d like a villa with concierge service", "Rent in Marbella before buying"] },
  asia: { title: "Residence & investment in Asia", topic: "asia-residency-company", greeting: "Hello, I’m Maya. Are you exploring residence, property investment or setting up a company in Asia? Which country interests you?", suggestions: ["Malaysia residency options", "Property investment in Malaysia", "Labuan company and residence"] },
} as const;
type Journey = keyof typeof journeys;
function isJourney(value: string | null): value is Journey { return value !== null && Object.hasOwn(journeys, value); }
const suggestions = ["Find a villa in Spain", "Rent a Marbella villa", "Malaysia residency options", "International money transfers"];
function safeLink(url:string) {
  return (url.startsWith("/") && !url.startsWith("//")) || url.startsWith("https://www.pfiberia.com/");
}
export function EuroAsiaConcierge() {
  const pathname=usePathname() || "/";
  const [open,setOpen]=useState(false);
  const [journey,setJourney]=useState<Journey | null>(null);
  const [messages,setMessages]=useState<Message[]>([]);
  const [question,setQuestion]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [enquiry,setEnquiry]=useState(false);
  const [sending,setSending]=useState(false);
  const [reference,setReference]=useState("");
  const [requirements,setRequirements]=useState("");
  const input=useRef<HTMLTextAreaElement>(null);
  const launcher=useRef<HTMLButtonElement>(null);
  const bottom=useRef<HTMLDivElement>(null);
  const requesting=useRef(false);
  const hidden=/^\/(vault|collaborators)(\/|$)/.test(pathname);
  function close() {setOpen(false);launcher.current?.focus();}
  useEffect(()=> {if (open && !enquiry && window.matchMedia("(pointer: fine)").matches) input.current?.focus();},[open,enquiry]);
  useEffect(()=> {bottom.current?.scrollIntoView({block:"nearest"});},[messages,busy,enquiry]);
  useEffect(()=> {
    if (!open) return;
    const escape=(event:KeyboardEvent)=> {if(event.key === "Escape") {setOpen(false);launcher.current?.focus();}};
    document.addEventListener("keydown",escape);
    return ()=>document.removeEventListener("keydown",escape);
  },[open]);
  useEffect(()=> {
    const selected = new URLSearchParams(window.location.search).get("maya");
    if (isJourney(selected) && !hidden) {
      setJourney(selected);
      setMessages([]);setQuestion("");setEnquiry(false);setError("");setReference("");
      setOpen(true);
    }
  },[pathname,hidden]);
  useEffect(() => {
    function openFromPage(event: Event) {
      const detail = (event as CustomEvent<{ journey?: string; source?: string }>).detail;
      if (hidden || !isJourney(detail?.journey || null)) return;
      setJourney(detail.journey as Journey);
      setMessages([]); setQuestion(""); setEnquiry(false); setError(""); setReference("");
      setOpen(true);
      trackEvent("maya_opened", { source: detail.source || pathname, journey: detail.journey || "" });
    }
    window.addEventListener("pfe:open-maya", openFromPage);
    return () => window.removeEventListener("pfe:open-maya", openFromPage);
  }, [hidden, pathname]);
  function openLauncher() {
    const selected: Journey | null = pathname.includes("luxury-villa-rentals") ? "rental" : pathname.includes("malaysia") || pathname.startsWith("/asia-gateway") ? "asia" : null;
    if (!messages.length && selected) setJourney(selected);
    setOpen(true);
    trackEvent("maya_opened", { source: pathname, journey: selected || journey || "general" });
  }
  async function ask(text:string) {
    const next=text.trim();if (!next || requesting.current) return;
    trackEvent("maya_question_sent", { source: pathname, journey: journey || "general" });
    requesting.current=true;
    setQuestion("");setError("");setBusy(true);
    const history=messages.slice(-6);
    setMessages(previous=>[...previous,{role:"user",text:next}]);
    const controller = new AbortController();
    let timedOut = false;
    const timeout = setTimeout(()=>{timedOut=true;controller.abort();},35000);
    try {
      const response=await fetch("/api/concierge",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:journey ? `Visitor interest: ${journeys[journey].title}. Visitor question: ${next}` : next,history:history.map(({role,text})=>({role,text}))}),signal:controller.signal});
      const result=await response.json();
      if (!response.ok || !result.answer) throw new Error(result.error || "Please try again or send your question to our team.");
      setMessages(previous=>[...previous,{role:"assistant",text:result.answer,sources:Array.isArray(result.sources)?result.sources.filter((s:Source)=>s && typeof s.url === "string" && safeLink(s.url)):[]}]);
      return {answer:result.answer as string};
    } catch(cause) {
      setError(!timedOut && cause instanceof Error && cause.name !== "TimeoutError" ? cause.message : "The assistant took too long to respond. Please try again or contact our team.");
      setQuestion(next);
    } finally {clearTimeout(timeout);requesting.current=false;setBusy(false);if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();}
  }
  function startEnquiry() {
    setRequirements((journey ? `Interest: ${journeys[journey].title}\n\n` : "") + messages.map(m=>`${m.role === "user" ? "Visitor" : "AI concierge"}: ${m.text}`).join("\n\n").slice(-4500));
    trackEvent("enquiry_started", { source: "maya", journey: journey || "general" });
    setError("");setEnquiry(true);
  }
  async function sendEnquiry(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();if(sending) return;
    const form=new FormData(event.currentTarget);setSending(true);setError("");
    try {
      const result=await submitEnquiry({enquiry_type:form.get("topic"),full_name:form.get("name"),email:form.get("email"),telephone_or_whatsapp:form.get("phone"),requirements,contact_desk:"EuroAsia AI Concierge",preferred_channel:"Email",website_region:"International",website_journey:form.get("topic") === "asia-residency-company" ? "asia" : "spain",company_website:form.get("company_website")});
      trackEvent("enquiry_submitted", { source: "maya", enquiry_type: String(form.get("topic") || "") });
      setReference(result.reference);
    } catch(cause) {setError(cause instanceof Error?cause.message:"Your enquiry could not be delivered. Please try again.");}
    finally {setSending(false);}
  }
  if(hidden) return null;
  return <div className={styles.root}>
    {open && <section className={styles.panel} role="dialog" aria-labelledby="euroasia-concierge-title">
      <header className={styles.header}>
        <div className={styles.identity}><Image src="/images/maya-ai-advisor.webp" alt="Maya, EuroAsia’s AI advisor" width={48} height={48} className={styles.avatar}/><div><h2 id="euroasia-concierge-title">Maya</h2><p>Your EuroAsia AI advisor</p></div></div>
        <button type="button" onClick={close} aria-label="Close AI concierge" className={styles.close}>×</button>
      </header>
      <div className={styles.content}>
        {enquiry ? reference ? <div className={styles.success} role="status"><h3>Your enquiry has been sent.</h3><p>Reference: {reference}</p><p>The EuroAsia team will contact you using the details you provided.</p><button type="button" onClick={()=>{setEnquiry(false);setReference("");}}>Back to conversation</button></div> : <form onSubmit={sendEnquiry} className={styles.form}>
          <button type="button" className={styles.back} onClick={()=>{setEnquiry(false);setError("");}}>Back to conversation</button>
          <h3>Speak with our team</h3><p>Review your message and share your contact details.</p>
          <label>Interested in<select name="topic" required defaultValue={journey ? journeys[journey].topic : "buy"}><option value="buy">Buying property</option><option value="luxury-rental">Luxury villa rentals</option><option value="asia-residency-company">Malaysia residency or company setup</option><option value="international-payments">Currency transfers</option><option value="partner">Another enquiry</option></select></label>
          <label>Name<input name="name" autoComplete="name" required maxLength={160}/></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={320}/></label>
          <label>Telephone / WhatsApp (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={80}/></label>
          <label>Your message<textarea value={requirements} onChange={e=>setRequirements(e.target.value)} required maxLength={5000} rows={5}/></label>
          <div className={styles.trap} aria-hidden="true"><input name="company_website" tabIndex={-1} autoComplete="off"/></div>
          <label className={styles.consent}><input type="checkbox" required/><span>I agree to be contacted about this enquiry and understand relevant partners may receive my details. <Link href="/privacy">Privacy notice</Link>.</span></label>
          <button type="submit" className={styles.primary} disabled={sending}>{sending?"Sending…":"Send enquiry"}</button>
        </form> : <>
          <div className={styles.welcome}>{journey ? <p>{journeys[journey].greeting}</p> : <><p>Hello, I’m Maya, your EuroAsia AI advisor. Speak to me or type your question below. Please ask anything you like.</p><p>I can help you explore property sales and purchases, luxury rentals, relocation, residency, company formation and international money transfers, and guide you to the relevant pages.</p></>}</div>
          {!messages.length && <div className={styles.suggestions}>{(journey ? journeys[journey].suggestions : suggestions).map(text=><button type="button" key={text} onClick={()=>void ask(text)} disabled={busy}>{text}</button>)}</div>}
          <div role="log" aria-label="Conversation" aria-live="polite" aria-relevant="additions">
            {messages.map((message,index)=><div key={index} className={`${styles.message} ${message.role === "user" ? styles.user : styles.assistant}`}><span className={styles.speaker}>{message.role === "user" ? "You" : "Maya"}</span><p>{message.text}</p>{Boolean(message.sources?.length) && <div className={styles.links}>{message.sources?.map(source=><Link href={source.url} key={source.url} onClick={()=>setOpen(false)}>{source.label}</Link>)}</div>}</div>)}
          </div>
          {busy && <p className={styles.thinking} role="status">Checking our website information…</p>}
          <div ref={bottom}/>
        </>}
        {error && <p className={styles.error} role="alert">{error}</p>}
      </div>
      {!enquiry && <footer className={styles.footer}>
        <ConciergeVoice greeting={journey ? journeys[journey].greeting : undefined} history={journey ? [{role:"assistant",text:journeys[journey].greeting},...messages] : messages} onQuestion={ask}/>
        <form onSubmit={e=>{e.preventDefault();void ask(question);}} className={styles.composer}>
          <label className={styles.srOnly} htmlFor="euroasia-question">Your question</label>
          <textarea ref={input} id="euroasia-question" value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Please ask anything you like…" maxLength={2000} rows={2} disabled={busy} onKeyDown={e=>{if(e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing){e.preventDefault();void ask(question);}}}/>
          <button type="submit" disabled={busy || !question.trim()} aria-label="Send question">Send</button>
        </form>
        <button type="button" className={styles.team} disabled={busy} onClick={startEnquiry}>Speak with the EuroAsia team</button>
        <p className={styles.note}>AI guidance. Availability and individual tax or residency advice require confirmation. Avoid sharing sensitive documents here.</p>
      </footer>}
    </section>}
    {!open && <button ref={launcher} type="button" className={styles.launcher} onClick={openLauncher} aria-expanded={open} aria-label="Speak to Maya, our AI chat advisor. Open the chat to speak or type your question."><Image src="/images/maya-ai-advisor.webp" alt="" width={48} height={48} className={styles.avatar}/><span className={styles.launcherCopy}><strong>Speak to Maya</strong><span>Our AI chat advisor</span><span>Speak or type your question</span></span></button>}
  </div>;
}
