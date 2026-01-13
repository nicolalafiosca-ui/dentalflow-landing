"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";

// Dentalflow MVP landing page — Next.js + Tailwind (no shadcn/ui).
// Fastest setup: connect FORM_ENDPOINT to Formspree.

const FORM_ENDPOINT = "https://formspree.io/f/xjggvjrj"; // <-- replace

const copy = {
  en: {
    nav: { product: "Product", how: "How it works", pricing: "Pricing", faq: "FAQ" },
    hero: {
      badge: "AI-powered Revenue Operator for Dental Clinics",
      h1: "From missed appointments to monthly cashflow",
      p: "Dentalflow reactivates lost treatment plans, missed recalls and inactive patients from your existing database — and turns them into booked chairs and measurable revenue.",
      ctaPrimary: "Book a 10-minute Revenue Scan",
      ctaSecondary: "See how it works",
      trust: "No setup fee • No software license • Pay only on results",
    },
    bullets: [
      "Recover unaccepted treatment plans",
      "Reduce no-shows with smart follow-ups",
      "Fill gaps in the schedule without ads",
      "Full attribution and monthly reporting",
    ],
    proof: {
      title: "Designed for busy clinics",
      p: "Works with exports (CSV/Excel) from your practice system. We start with your highest-value lost quotes.",
    },
    problem: {
      title: "Most clinics already have hidden revenue",
      p: "Unaccepted quotes, postponed implants, forgotten recalls — the money is already inside your patient database. Staff has no time to chase it consistently.",
      stats: [
        { k: "40–60%", v: "quotes are not accepted" },
        { k: "25–40%", v: "recalls are missed" },
        { k: "10–20%", v: "appointments cancel/no-show" },
      ],
    },
    solution: {
      title: "Dentalflow installs a Revenue Recovery System",
      p: "We contact patients with compliant, human-sounding messages, follow up automatically, and book free review visits — while logging every touchpoint.",
      cards: [
        { title: "WhatsApp outreach", desc: "Personalized messages + follow-ups that feel human." },
        { title: "Inbound handling", desc: "We reply, qualify interest, and guide to booking." },
        { title: "Attribution", desc: "Tracking links + logs so revenue is measurable." },
      ],
    },
    how: {
      title: "How it works",
      steps: [
        { title: "Export your lost quotes", desc: "CSV/Excel: patient name, phone, quote value, date." },
        { title: "Dentalflow activates outreach", desc: "We start with quotes above your chosen threshold (e.g., 500€+)." },
        { title: "Patients book review visits", desc: "We propose times or send a booking link. Your chairs get filled." },
        { title: "You get paid, then we share", desc: "You pay only a percentage of the revenue we generate." },
      ],
    },
    pricing: {
      title: "Pricing",
      kicker: "Performance-based. No results, no cost.",
      cardTitle: "Revenue Share",
      price: "30%",
      priceNote: "of Dentalflow-attributed revenue",
      includes: [
        "Setup & import support",
        "WhatsApp outreach + follow-ups",
        "Conversation handling (inbound)",
        "Attribution logs & monthly report",
        "Opt-out & compliance controls",
      ],
      cta: "Get your Revenue Scan",
      footnote: "Dentalflow does not provide medical advice. Communications are operational only.",
    },
    lead: {
      title: "Free 10-minute Revenue Scan",
      p: "We estimate how much revenue is already in your database and what Dentalflow can recover in the first 14 days.",
      fields: { clinic: "Clinic name", name: "Your name", email: "Email", phone: "Phone", city: "City", notes: "Notes (optional)" },
      submit: "Request scan",
      submitting: "Sending…",
      successTitle: "Request received",
      successBody: "We’ll contact you to schedule your 10-minute scan.",
      errorTitle: "Something went wrong",
      errorBody: "Please try again.",
      consent: "By submitting, you agree to be contacted about Dentalflow.",
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "Do we need to install software?", a: "No. We can start from a CSV/Excel export. Deeper integrations can be added later." },
        { q: "How do you attribute revenue?", a: "Tracking links, patient IDs and outreach logs. Revenue is attributed within 120 days from first contact." },
        { q: "Is this compliant?", a: "Dentalflow does not provide medical advice. We manage communications and bookings, with opt-out and audit logs." },
        { q: "What languages do you support?", a: "English, Hungarian, and Italian." },
      ],
    },
    footer: {
      line1: "Dentalflow — AI-powered Revenue Operator for Dental Clinics",
      line2: "Budapest • Europe",
      legal: "Dentalflow does not provide medical advice. Communications are operational only.",
    },
  },
  hu: {
    nav: { product: "Megoldás", how: "Hogyan működik", pricing: "Árazás", faq: "GYIK" },
    hero: {
      badge: "AI-alapú bevételi operátor fogászati klinikáknak",
      h1: "Elmaradt időpontokból havi cashflow",
      p: "A Dentalflow visszaaktiválja az elutasított kezelési terveket, elmaradt visszahívásokat és inaktív pácienseket a meglévő adatbázisodból — és foglalt székekké, mérhető bevétellé alakítja.",
      ctaPrimary: "10 perces Bevétel-Scan kérése",
      ctaSecondary: "Hogyan működik",
      trust: "Nincs beállítási díj • Nincs szoftverlicenc • Csak eredmény után fizetsz",
    },
    bullets: [
      "Elutasított kezelési tervek visszanyerése",
      "No-show csökkentése okos utánkövetéssel",
      "Üres idősávok feltöltése hirdetés nélkül",
      "Teljes attribúció és havi riport",
    ],
    proof: {
      title: "Elfoglalt klinikákra tervezve",
      p: "CSV/Excel exporttal indulunk a praxisrendszeredből. A legértékesebb elveszett ajánlatokkal kezdünk.",
    },
    problem: {
      title: "A legtöbb klinikánál rejtett bevétel van",
      p: "Elutasított ajánlatok, halogatott implantok, elfelejtett kontrollok — a pénz már az adatbázisodban van. A személyzetnek nincs ideje következetesen utána menni.",
      stats: [
        { k: "40–60%", v: "ajánlat nem kerül elfogadásra" },
        { k: "25–40%", v: "visszahívás elmarad" },
        { k: "10–20%", v: "lemondás / no-show" },
      ],
    },
    solution: {
      title: "A Dentalflow bevétel-visszanyerő rendszert telepít",
      p: "Empatikus, emberi hangú üzenetekkel keresünk meg pácienseket, automatikusan utánkövetünk, és ingyenes kontroll időpontokra terelünk — minden érintés naplózva.",
      cards: [
        { title: "WhatsApp megkeresés", desc: "Személyre szabott üzenetek + emberi utánkövetés." },
        { title: "Bejövő kezelés", desc: "Válaszolunk, minősítünk, és foglalásra vezetünk." },
        { title: "Attribúció", desc: "Követő linkek + logok, így mérhető a bevétel." },
      ],
    },
    how: {
      title: "Hogyan működik",
      steps: [
        { title: "Elveszett ajánlatok exportálása", desc: "CSV/Excel: páciens neve, telefon, ajánlat értéke, dátum." },
        { title: "A Dentalflow elindítja a megkeresést", desc: "A kiválasztott küszöb felett kezdünk (pl. 500€+)." },
        { title: "Páciensek kontrollra foglalnak", desc: "Időpontot javaslunk vagy foglaló linket küldünk. Telnek a székek." },
        { title: "Te bevételt kapsz, mi részesedünk", desc: "Csak a generált bevétel százalékát fizeted." },
      ],
    },
    pricing: {
      title: "Árazás",
      kicker: "Teljesítmény alapú. Nincs eredmény, nincs költség.",
      cardTitle: "Bevétel-részesedés",
      price: "30%",
      priceNote: "a Dentalflow által attribútált bevételből",
      includes: [
        "Beállítás & import támogatás",
        "WhatsApp megkeresés + utánkövetés",
        "Párbeszédek kezelése (bejövő)",
        "Attribúciós logok & havi riport",
        "Leiratkozás & megfelelőségi kontrollok",
      ],
      cta: "Kérem a Bevétel-Scant",
      footnote: "A Dentalflow nem ad orvosi tanácsot. A kommunikáció operatív jellegű.",
    },
    lead: {
      title: "Ingyenes 10 perces Bevétel-Scan",
      p: "Megbecsüljük, mennyi bevétel van már az adatbázisodban, és mit tud visszanyerni a Dentalflow az első 14 napban.",
      fields: { clinic: "Klinika neve", name: "Név", email: "Email", phone: "Telefon", city: "Város", notes: "Megjegyzés (opcionális)" },
      submit: "Scan kérése",
      submitting: "Küldés…",
      successTitle: "Kérés elküldve",
      successBody: "Hamarosan felvesszük veled a kapcsolatot az időpont egyeztetéséhez.",
      errorTitle: "Hiba történt",
      errorBody: "Kérjük próbáld újra.",
      consent: "Beküldéssel hozzájárulsz, hogy a Dentalflow-val kapcsolatban megkeressünk.",
    },
    faq: {
      title: "GYIK",
      items: [
        { q: "Telepíteni kell szoftvert?", a: "Nem. CSV/Excel exporttal indulunk. Később mélyebb integrációk is jöhetnek." },
        { q: "Hogyan történik a bevétel attribúció?", a: "Követő linkek, páciensazonosítók és megkeresési logok alapján. 120 napon belül az első kapcsolatfelvételtől." },
        { q: "Megfelelőségi szempontok?", a: "A Dentalflow nem ad orvosi tanácsot. Kommunikációt és foglalást kezel, leiratkozással és audit logokkal." },
        { q: "Milyen nyelveken működik?", a: "Angol, magyar és olasz." },
      ],
    },
    footer: {
      line1: "Dentalflow — AI-alapú bevételi operátor fogászati klinikáknak",
      line2: "Budapest • Europe",
      legal: "A Dentalflow nem nyújt orvosi tanácsot. A kommunikáció operatív jellegű.",
    },
  },
  it: {
    nav: { product: "Prodotto", how: "Come funziona", pricing: "Prezzi", faq: "FAQ" },
    hero: {
      badge: "Operatore di fatturato per studi dentistici",
      h1: "Da appuntamenti persi a cashflow mensile",
      p: "Dentalflow riattiva preventivi non accettati, richiami dimenticati e pazienti inattivi dal tuo database — trasformandoli in appuntamenti e fatturato misurabile.",
      ctaPrimary: "Prenota una Revenue Scan di 10 minuti",
      ctaSecondary: "Guarda come funziona",
      trust: "Nessun costo di avvio • Nessuna licenza software • Paghi solo sui risultati",
    },
    bullets: [
      "Recupera preventivi non accettati",
      "Riduce i no-show con follow-up intelligenti",
      "Riempie i buchi in agenda senza ads",
      "Attribuzione completa e report mensile",
    ],
    proof: {
      title: "Progettato per studi sempre pieni",
      p: "Funziona con export (CSV/Excel) dal tuo gestionale. Si parte dai preventivi persi a valore più alto.",
    },
    problem: {
      title: "La maggior parte degli studi ha fatturato nascosto",
      p: "Preventivi non accettati, impianti rimandati, richiami dimenticati — i soldi sono già nel tuo database. La segreteria non ha tempo di inseguire tutto con costanza.",
      stats: [
        { k: "40–60%", v: "preventivi non accettati" },
        { k: "25–40%", v: "richiami mancati" },
        { k: "10–20%", v: "cancellazioni / no-show" },
      ],
    },
    solution: {
      title: "Dentalflow installa un sistema di Revenue Recovery",
      p: "Contattiamo i pazienti con messaggi conformi e “umani”, facciamo follow-up automatici e prenotiamo visite di revisione — registrando ogni interazione.",
      cards: [
        { title: "WhatsApp", desc: "Messaggi personalizzati + follow-up che sembrano umani." },
        { title: "Gestione risposte", desc: "Rispondiamo, qualifichiamo e guidiamo alla prenotazione." },
        { title: "Attribuzione", desc: "Link tracciati + log per misurare il fatturato." },
      ],
    },
    how: {
      title: "Come funziona",
      steps: [
        { title: "Esporta i preventivi persi", desc: "CSV/Excel: nome, telefono, valore preventivo, data." },
        { title: "Dentalflow avvia i contatti", desc: "Partiamo sopra la soglia scelta (es. 500€+)." },
        { title: "I pazienti prenotano una revisione", desc: "Proponiamo orari o inviamo un link di prenotazione. L’agenda si riempie." },
        { title: "Incassi tu, poi condividiamo", desc: "Paghi solo una percentuale del fatturato generato." },
      ],
    },
    pricing: {
      title: "Prezzi",
      kicker: "A performance. Se non portiamo soldi, non paghi.",
      cardTitle: "Revenue Share",
      price: "30%",
      priceNote: "del fatturato attribuito a Dentalflow",
      includes: [
        "Setup e supporto import",
        "WhatsApp + follow-up",
        "Gestione conversazioni (inbound)",
        "Log di attribuzione e report mensile",
        "Opt-out e controlli compliance",
      ],
      cta: "Richiedi la Revenue Scan",
      footnote: "Dentalflow non fornisce consulenza medica. Gestisce solo comunicazione e prenotazioni.",
    },
    lead: {
      title: "Revenue Scan gratuita (10 minuti)",
      p: "Stimiamo quanto fatturato è già nel tuo database e cosa può recuperare Dentalflow nei primi 14 giorni.",
      fields: { clinic: "Nome studio", name: "Il tuo nome", email: "Email", phone: "Telefono", city: "Città", notes: "Note (opzionali)" },
      submit: "Richiedi scan",
      submitting: "Invio…",
      successTitle: "Richiesta ricevuta",
      successBody: "Ti contatteremo per fissare la scan di 10 minuti.",
      errorTitle: "Qualcosa è andato storto",
      errorBody: "Riprova tra poco.",
      consent: "Inviando, accetti di essere contattato riguardo Dentalflow.",
    },
    faq: {
      title: "FAQ",
      items: [
        { q: "Dobbiamo installare software?", a: "No. Possiamo partire da un export CSV/Excel. Integrazioni più profonde si possono aggiungere dopo." },
        { q: "Come attribuite il fatturato?", a: "Link tracciati, ID paziente e log dei contatti. Attribuiamo entro 120 giorni dal primo contatto." },
        { q: "È a norma?", a: "Dentalflow non fornisce consulenza medica. Gestisce comunicazioni e prenotazioni, con opt-out e audit log." },
        { q: "Che lingue supportate?", a: "Inglese, ungherese e italiano." },
      ],
    },
    footer: {
      line1: "Dentalflow — Operatore di fatturato per studi dentistici",
      line2: "Budapest • Europe",
      legal: "Dentalflow non fornisce consulenza medica. La comunicazione è solo operativa.",
    },
  },
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-3xl border bg-white/60 backdrop-blur shadow-sm", className)}>
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title, desc }: { kicker?: string; title: string; desc?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {kicker ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-2xl border px-3 py-1 text-sm text-slate-600">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-slate-400" />
          <span>{kicker}</span>
        </div>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {desc ? <p className="mt-3 text-base text-slate-600">{desc}</p> : null}
    </div>
  );
}

function getUtmParams() {
  if (typeof window === "undefined") return {} as Record<string, string>;
  const params = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
  const out: Record<string, string> = {};
  for (const k of keys) {
    const v = params.get(k);
    if (v) out[k] = v;
  }
  return out;
}

export default function Page() {
  const [lang, setLang] = useState<"en" | "hu" | "it">("en");
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!langRef.current) return;
      const target = e.target as Node;
      if (!langRef.current.contains(target)) setLangOpen(false);
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setLangOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  function setLanguage(next: "en" | "hu" | "it") {
    setLang(next);
    setLangOpen(false);
  }
  const t = useMemo(() => copy[lang], [lang]);

  const [form, setForm] = useState({ clinic: "", name: "", email: "", phone: "", city: "", notes: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    try {
      const fd = new FormData();
      const payload = {
        ...form,
        lang,
        ...getUtmParams(),
        submittedAt: new Date().toISOString(),
      };
      Object.entries(payload).forEach(([k, v]) => fd.append(k, String(v ?? "")));

      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("Bad response");

      setStatus("success");
      setForm({ clinic: "", name: "", email: "", phone: "", city: "", notes: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Header */}
   <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
  <div className="mx-auto max-w-6xl px-4 py-3">
    <div className="flex items-center justify-between gap-4">
      {/* LEFT: big logo */}
      <a href="#" className="flex items-center">
        <img
          src="/logo.png"
          alt="Dentalflow"
          className="h-20 sm:h-24 md:h-28 w-auto"
        />
      </a>

      {/* RIGHT: nav + language + CTA */}
      <div className="flex items-center gap-2">
        <nav className="hidden items-center gap-6 lg:flex">
          <a className="text-sm text-slate-600 hover:text-slate-900" href="#product">{t.nav.product}</a>
          <a className="text-sm text-slate-600 hover:text-slate-900" href="#how">{t.nav.how}</a>
          <a className="text-sm text-slate-600 hover:text-slate-900" href="#pricing">{t.nav.pricing}</a>
          <a className="text-sm text-slate-600 hover:text-slate-900" href="#faq">{t.nav.faq}</a>
        </nav>

        {/* Language dropdown */}
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((v) => !v)}
            className="rounded-2xl border bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
            aria-haspopup="menu"
            aria-expanded={langOpen}
          >
            {lang === "en" ? "English" : lang === "hu" ? "Magyar" : "Italiano"}{" "}
            <span className="ml-1">▾</span>
          </button>

          {langOpen ? (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-44 overflow-hidden rounded-2xl border bg-white shadow-sm"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => setLanguage("en")}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-slate-50"
              >
                <span>English</span>
                <span className={cn("text-slate-900", lang === "en" ? "opacity-100" : "opacity-0")}>✓</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => setLanguage("hu")}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-slate-50"
              >
                <span>Magyar</span>
                <span className={cn("text-slate-900", lang === "hu" ? "opacity-100" : "opacity-0")}>✓</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => setLanguage("it")}
                className="flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-slate-50"
              >
                <span>Italiano</span>
                <span className={cn("text-slate-900", lang === "it" ? "opacity-100" : "opacity-0")}>✓</span>
              </button>
            </div>
          ) : null}
        </div>

        <a
          href="#scan"
          className="hidden rounded-2xl bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 sm:inline-block"
        >
          {t.hero.ctaPrimary}
        </a>
      </div>
    </div>
  </div>
</header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex rounded-2xl border bg-white px-3 py-1 text-sm text-slate-600">
                {t.hero.badge}
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{t.hero.h1}</h1>
              <p className="mt-4 text-base text-slate-600">{t.hero.p}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#scan"
                  className="inline-flex items-center rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
                >
                  {t.hero.ctaPrimary}
                  <span className="ml-2">→</span>
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center rounded-2xl border bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              <div className="mt-6 text-sm text-slate-500">{t.hero.trust}</div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {t.bullets.map((b) => (
                  <div key={b} className="flex items-start gap-2 text-sm text-slate-800">
                    <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border bg-white">✓</div>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:justify-self-end">
              <Card>
                <div className="p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border bg-white">🛡️</div>
                    <div>
                      <div className="font-semibold">{t.proof.title}</div>
                      <div className="mt-1 text-sm text-slate-600">{t.proof.p}</div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {t.problem.stats.map((s) => (
                      <div key={s.v} className="flex items-center justify-between rounded-2xl border bg-white p-4">
                        <div className="text-sm text-slate-600">{s.v}</div>
                        <div className="text-lg font-semibold">{s.k}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-2xl border bg-white p-4 text-sm text-slate-600">
                    <span className="font-medium text-slate-900">MVP focus:</span> lost quotes (500€+) → WhatsApp follow-ups → booked review visits → attribution.
                  </div>

                  <div className="mt-6">
                    <a
                      href="#scan"
                      className="block w-full rounded-2xl bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-slate-800"
                    >
                      {t.hero.ctaPrimary}
                    </a>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="product" className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title={t.problem.title} desc={t.problem.p} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.problem.stats.map((s) => (
              <Card key={s.v}>
                <div className="p-6">
                  <div className="text-3xl font-semibold tracking-tight">{s.k}</div>
                  <div className="mt-2 text-sm text-slate-600">{s.v}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title={t.solution.title} desc={t.solution.p} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {t.solution.cards.map((c) => (
              <Card key={c.title}>
                <div className="p-6">
                  <div className="font-semibold">{c.title}</div>
                  <div className="mt-2 text-sm text-slate-600">{c.desc}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How */}
      <section id="how" className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title={t.how.title} />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {t.how.steps.map((s, idx) => (
              <Card key={s.title}>
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-2xl border bg-white text-sm font-semibold">
                      {idx + 1}
                    </div>
                    <div className="font-semibold">{s.title}</div>
                  </div>
                  <div className="mt-3 text-sm text-slate-600">{s.desc}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href="#scan"
              className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              {t.hero.ctaPrimary}
            </a>
          </div>
        </div>
      </section>

      {/* Pricing + Form */}
      <section id="pricing" className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title={t.pricing.title} kicker={t.pricing.kicker} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card>
              <div className="p-8">
                <div className="text-sm text-slate-600">{t.pricing.cardTitle}</div>
                <div className="mt-3 flex items-end gap-2">
                  <div className="text-5xl font-semibold tracking-tight">{t.pricing.price}</div>
                  <div className="pb-1 text-sm text-slate-600">{t.pricing.priceNote}</div>
                </div>

                <ul className="mt-6 grid gap-3">
                  {t.pricing.includes.map((it) => (
                    <li key={it} className="flex items-start gap-2 text-sm text-slate-800">
                      <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border bg-white">✓</div>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <a
                    href="#scan"
                    className="block w-full rounded-2xl bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-slate-800"
                  >
                    {t.pricing.cta}
                  </a>
                </div>

                <div className="mt-4 text-xs text-slate-600">{t.pricing.footnote}</div>
              </div>
            </Card>

            <Card>
              <div className="p-8" id="scan">
                <div className="text-xl font-semibold">{t.lead.title}</div>
                <div className="mt-2 text-sm text-slate-600">{t.lead.p}</div>

                <form onSubmit={onSubmit} className="mt-6 grid gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder={t.lead.fields.clinic}
                      value={form.clinic}
                      onChange={(e) => setForm((f) => ({ ...f, clinic: e.target.value }))}
                      required
                    />
                    <input
                      className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder={t.lead.fields.city}
                      value={form.city}
                      onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder={t.lead.fields.name}
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      required
                    />
                    <input
                      className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                      placeholder={t.lead.fields.phone}
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    />
                  </div>

                  <input
                    type="email"
                    className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                    placeholder={t.lead.fields.email}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    required
                  />

                  <input
                    className="w-full rounded-2xl border bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                    placeholder={t.lead.fields.notes}
                    value={form.notes}
                    onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  />

                  <button
                    type="submit"
                    className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-60"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? t.lead.submitting : t.lead.submit}
                  </button>

                  {status === "success" ? (
                    <div className="rounded-2xl border bg-white p-4 text-sm">
                      <div className="font-semibold">{t.lead.successTitle}</div>
                      <div className="text-slate-600">{t.lead.successBody}</div>
                    </div>
                  ) : null}

                  {status === "error" ? (
                    <div className="rounded-2xl border bg-white p-4 text-sm">
                      <div className="font-semibold">{t.lead.errorTitle}</div>
                      <div className="text-slate-600">{t.lead.errorBody}</div>
                    </div>
                  ) : null}

                  <div className="text-xs text-slate-600">{t.lead.consent}</div>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <SectionTitle title={t.faq.title} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {t.faq.items.map((it) => (
              <Card key={it.q}>
                <div className="p-6">
                  <div className="font-semibold">{it.q}</div>
                  <div className="mt-2 text-sm text-slate-600">{it.a}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="text-sm font-medium">{t.footer.line1}</div>
          <div className="mt-1 text-sm text-slate-500">{t.footer.line2}</div>
          <div className="mt-4 text-xs text-slate-600">{t.footer.legal}</div>
        </div>
      </footer>
    </div>
  );
}
