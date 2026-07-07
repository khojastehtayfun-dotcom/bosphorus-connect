"use client";

import { useState } from "react";

export default function Home() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    // Web3Forms: kostenloser Access Key auf https://web3forms.com (E-Mail eingeben, Key kommt per Mail)
    data.append("access_key", "DEIN_WEB3FORMS_ACCESS_KEY");
    data.append("subject", "Neue Anfrage über bosphorus-connect.de");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("ok");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const services = [
    { icon: "◎", title: "Recruiting & Personalvermittlung", text: "Wir finden und stellen qualifizierte Fachkräfte – passgenau für Ihre Anforderungen." },
    { icon: "↗", title: "Vertrieb & Kundenkontakt", text: "In- & Outbound, Terminierung und Leadgenerierung – von Muttersprachlern geführt." },
    { icon: "◇", title: "Social Media & Marketing", text: "Content, Community-Management und Kampagnen für Ihre Marke im DACH-Markt." },
    { icon: "‹›", title: "Web & IT", text: "Websites, Entwicklung und technische Unterstützung durch erfahrene Fachkräfte." },
    { icon: "⚒", title: "Handwerk", text: "Erfahrene Handwerker für Bau, Montage und Instandhaltung." },
    { icon: "✦", title: "Reinigungskräfte", text: "Zuverlässige Kräfte für Unterhalts-, Bau- und Objektreinigung." },
    { icon: "▤", title: "Umzugshelfer", text: "Tatkräftige Unterstützung für Umzüge und Logistik – flexibel abrufbar." },
    { icon: "☀", title: "Saisonarbeiter", text: "Zusätzliche Kräfte für Spitzenzeiten – schnell verfügbar und einsatzbereit." },
  ];

  const roles = ["Sales Agents", "Kundenberater", "Recruiter", "Social-Media-Manager", "Webentwickler", "IT-Support", "Grafikdesigner", "Handwerker", "Reinigungskräfte", "Umzugshelfer", "Saisonarbeiter", "Backoffice"];

  const benefits = [
    { icon: "✦", title: "Passgenau statt Standard", text: "Sprache, Qualifikation und Einsatzort richten sich nach Ihrem Bedarf – nicht nach unserem Katalog." },
    { icon: "€", title: "Nearshore-Kostenvorteil", text: "Starke Leistung zu einem Bruchteil der Inlandskosten." },
    { icon: "↗", title: "Bis zu 500 Kräfte pro Projekt", text: "Vom kleinen Pilotteam bis zum Großauftrag – wir stellen die nötige Kapazität bereit." },
    { icon: "◎", title: "Individuell zusammengestellt", text: "Für jedes Projekt das Team, das fachlich und menschlich passt." },
    { icon: "🛡", title: "DSGVO-konform", text: "Saubere Prozesse, Standardvertragsklauseln, Verschlüsselung." },
    { icon: "◷", title: "Start ohne Risiko", text: "Kleines Pilotteam zuerst – Sie überzeugen sich, bevor Sie skalieren." },
  ];

  const steps = [
    { n: "01", title: "Anfrage", text: "Sie schildern uns Ihr Projekt und Ihren Bedarf." },
    { n: "02", title: "Beratung", text: "Wir stimmen Ziele, Umfang und Profile mit Ihnen ab." },
    { n: "03", title: "Pilotteam", text: "Ein kleines Team startet und liefert erste Ergebnisse." },
    { n: "04", title: "Skalierung", text: "Überzeugt? Wir bauen aus – bis zur benötigten Projektgröße." },
  ];

  const nav: [string, string][] = [
    ["#leistungen", "Leistungen"], ["#personal", "Personal"], ["#vorteile", "Vorteile"], ["#ablauf", "Ablauf"], ["#ueber", "Über uns"],
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      <style>{`
        html{scroll-behavior:smooth}
        .grad-text{background:linear-gradient(100deg,#2563EB,#38BDF8);-webkit-background-clip:text;background-clip:text;color:transparent}
        .btn-primary{background:linear-gradient(100deg,#2563EB,#1D4ED8);box-shadow:0 10px 24px -8px rgba(37,99,235,.55);transition:filter .2s,transform .2s}
        .btn-primary:hover{filter:brightness(1.06);transform:translateY(-1px)}
        .card{transition:transform .25s,box-shadow .25s,border-color .25s}
        .card:hover{transform:translateY(-6px);box-shadow:0 22px 44px -22px rgba(15,43,107,.45);border-color:#BBD2FF}
        .chip{transition:background .2s,border-color .2s,color .2s}
        .chip:hover{background:#2563EB;border-color:#2563EB;color:#fff}
        .float{animation:float 9s ease-in-out infinite}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
        .hero-mesh{background:radial-gradient(60% 55% at 78% 18%,rgba(56,189,248,.18),transparent 60%),radial-gradient(55% 50% at 18% 12%,rgba(37,99,235,.14),transparent 60%),#fff}
        @media (prefers-reduced-motion:reduce){.float{animation:none}}
      `}</style>

      {/* NAV */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#E9EFF9]">
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2.5">
            <svg width="34" height="34" viewBox="0 0 100 100" aria-hidden>
              <circle cx="40" cy="50" r="26" fill="none" stroke="#2563EB" strokeWidth="9" />
              <circle cx="60" cy="50" r="26" fill="none" stroke="#60A5FA" strokeWidth="9" />
            </svg>
            <span className="font-bold text-lg tracking-tight">Bosphorus <span className="text-[#2563EB]">Connect</span></span>
          </a>
          <div className="hidden md:flex items-center gap-7 text-[15px] text-[#475569]">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="hover:text-[#2563EB] transition">{label}</a>
            ))}
          </div>
          <a href="#kontakt" className="btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-full">Anfrage stellen</a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero-mesh relative overflow-hidden">
          <svg className="float absolute -right-24 -top-10 opacity-[0.07] hidden sm:block" width="620" height="620" viewBox="0 0 100 100" aria-hidden>
            <circle cx="40" cy="50" r="30" fill="none" stroke="#2563EB" strokeWidth="6" />
            <circle cx="60" cy="50" r="30" fill="none" stroke="#2563EB" strokeWidth="6" />
          </svg>
          <div className="max-w-6xl mx-auto px-5 pt-20 pb-24 relative">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold tracking-wider text-[#2563EB] bg-[#EAF1FF] border border-[#D6E4FF] rounded-full px-4 py-1.5 uppercase">
              Personaldienstleister · DACH &amp; Türkei
            </p>
            <h1 className="mt-6 text-[44px] sm:text-6xl font-bold leading-[1.05] tracking-tight max-w-3xl">
              Das passende Personal für <span className="grad-text">jedes Projekt.</span>
            </h1>
            <p className="mt-6 text-lg text-[#475569] max-w-2xl leading-relaxed">
              Bosphorus Connect ist Ihr Personaldienstleister für den DACH-Raum und die Türkei.
              Aus einem breiten Pool an Fachkräften stellen wir für jedes Projekt genau die Menschen zusammen,
              die Ihre Anforderungen am besten erfüllen – in Sprache, Qualifikation und Einsatzort.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#kontakt" className="btn-primary text-white font-semibold px-7 py-3.5 rounded-full">Anfrage stellen</a>
              <a href="#leistungen" className="font-semibold px-7 py-3.5 rounded-full border border-[#CFDBF0] text-[#1E3A8A] hover:bg-[#F3F7FF] transition">Leistungen ansehen</a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <div className="flex items-center gap-2 text-[#334155]"><span className="text-[#2563EB] font-bold text-lg">★</span> Passgenau nach Ihrem Bedarf</div>
              <div className="flex items-center gap-2 text-[#334155]"><span className="text-[#2563EB] font-bold text-lg">↗</span> Bis zu 500 Kräfte pro Projekt</div>
              <div className="flex items-center gap-2 text-[#334155]"><span className="text-[#2563EB] font-bold text-lg">✓</span> DSGVO-konform</div>
            </div>
          </div>
        </section>

        {/* LEISTUNGEN */}
        <section id="leistungen" className="max-w-6xl mx-auto px-5 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-[#2563EB] uppercase">Leistungen</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">Personal über alle Bereiche</h2>
            <p className="mt-4 text-[#475569] text-lg">Von Fachkräften im Büro bis zu gewerblichen Kräften vor Ort – Sie brauchen kein eigenes Team aufzubauen. Wir stellen es, geschult und einsatzbereit.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.title} className="card bg-white border border-[#E7EEFA] rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-[#EAF1FF] flex items-center justify-center text-[#2563EB] text-xl">{s.icon}</div>
                <h3 className="mt-5 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-[15px] text-[#475569] leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-[#475569]">Weitere Bereiche auf Anfrage – als Personaldienstleister sind wir nicht auf diese Auswahl begrenzt.</p>
        </section>

        {/* PERSONAL */}
        <section id="personal" className="bg-[#F5F9FF] border-y border-[#E7EEFA]">
          <div className="max-w-6xl mx-auto px-5 py-24">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-semibold tracking-widest text-[#2563EB] uppercase">Bereitstellbares Personal</p>
                <h2 className="mt-3 text-4xl font-bold tracking-tight">Ein Pool, für jeden Bedarf</h2>
                <p className="mt-4 text-[#475569] text-lg leading-relaxed">
                  Statt eines Standardteams stellen wir aus unserem Pool genau die Kräfte zusammen, die zu Ihrem
                  Projekt passen – fachlich und menschlich. Ob deutschsprachige Muttersprachler für den DACH-Markt
                  oder Kräfte für Ihren Standort in der Türkei: Wir richten uns nach dem, was Ihr Projekt wirklich braucht.
                </p>
                <a href="#kontakt" className="inline-block mt-8 btn-primary text-white font-semibold px-7 py-3.5 rounded-full">Passendes Team anfragen</a>
              </div>
              <div className="flex flex-wrap gap-3">
                {roles.map((r) => (
                  <span key={r} className="chip bg-white border border-[#D6E4FF] rounded-full px-5 py-2.5 text-[15px] font-medium cursor-default">{r}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VORTEILE */}
        <section id="vorteile" className="max-w-6xl mx-auto px-5 py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest text-[#2563EB] uppercase">Vorteile</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">Warum Bosphorus Connect</h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b) => (
              <div key={b.title} className="p-6 rounded-2xl border border-[#E7EEFA]">
                <div className="text-[#2563EB] text-2xl">{b.icon}</div>
                <h3 className="mt-3 font-semibold text-lg">{b.title}</h3>
                <p className="mt-2 text-[15px] text-[#475569]">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABLAUF */}
        <section id="ablauf" className="bg-[#0A1B3D] text-white">
          <div className="max-w-6xl mx-auto px-5 py-24">
            <p className="text-sm font-semibold tracking-widest text-[#7FB0FF] uppercase">Ablauf</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight">In vier Schritten zum Team</h2>
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((s) => (
                <div key={s.n}>
                  <div className="text-[#60A5FA] text-sm font-bold tracking-widest">{s.n}</div>
                  <h3 className="mt-2 font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-[#B7C6E6]">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ÜBER UNS */}
        <section id="ueber" className="max-w-6xl mx-auto px-5 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest text-[#2563EB] uppercase">Über uns</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight">Vom Callcenter zum Personaldienstleister</h2>
              <p className="mt-4 text-[#475569] text-lg leading-relaxed">
                Seit sechs Jahren bauen wir Teams für Unternehmen im DACH-Raum und der Türkei auf. Was als Callcenter
                begann, ist heute ein Personaldienstleister mit einem breiten, wachsenden Pool an Kräften – von
                Recruiting über Vertrieb und Marketing bis hin zu Handwerk und Helfern.
              </p>
              <div className="mt-10 grid grid-cols-3 gap-6">
                <div><div className="text-4xl font-bold text-[#2563EB]">6</div><div className="text-sm text-[#475569] mt-1">Jahre Erfahrung</div></div>
                <div><div className="text-4xl font-bold text-[#2563EB]">bis&nbsp;500</div><div className="text-sm text-[#475569] mt-1">Kräfte pro Auftrag</div></div>
                <div><div className="text-4xl font-bold text-[#2563EB]">8+</div><div className="text-sm text-[#475569] mt-1">Einsatzbereiche</div></div>
              </div>
            </div>
            <div className="flex justify-center">
              <svg width="300" height="300" viewBox="0 0 100 100" aria-hidden>
                <circle cx="40" cy="50" r="30" fill="none" stroke="#2563EB" strokeWidth="5" />
                <circle cx="60" cy="50" r="30" fill="none" stroke="#60A5FA" strokeWidth="5" />
              </svg>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section id="kontakt" className="bg-[#F5F9FF] border-t border-[#E7EEFA]">
          <div className="max-w-6xl mx-auto px-5 py-24 grid lg:grid-cols-2 gap-14">
            <div>
              <p className="text-sm font-semibold tracking-widest text-[#2563EB] uppercase">Kontakt</p>
              <h2 className="mt-3 text-4xl font-bold tracking-tight">Lassen Sie uns sprechen</h2>
              <p className="mt-4 text-[#475569] text-lg leading-relaxed">
                Schildern Sie uns Ihr Projekt – wir melden uns mit einem konkreten Vorschlag, wie Ihr Team aussehen könnte. Unverbindlich.
              </p>
              <div className="mt-8 space-y-3 text-[#334155]">
                <div className="flex items-center gap-3"><span className="text-[#2563EB]">✉</span> khojastehtayfun@gmail.com</div>
                <div className="flex items-center gap-3"><span className="text-[#2563EB]">◷</span> Antwort in der Regel binnen 24 Stunden</div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="bg-white border border-[#E7EEFA] rounded-2xl p-7 shadow-[0_20px_50px_-30px_rgba(15,43,107,.4)]">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-[#334155]">Name</label>
                  <input name="name" required type="text" className="mt-1.5 w-full rounded-xl border border-[#D8E2F2] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DDE9FF]" placeholder="Ihr Name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#334155]">Firma</label>
                  <input name="firma" type="text" className="mt-1.5 w-full rounded-xl border border-[#D8E2F2] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DDE9FF]" placeholder="Ihre Firma" />
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-[#334155]">E-Mail</label>
                <input name="email" required type="email" className="mt-1.5 w-full rounded-xl border border-[#D8E2F2] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DDE9FF]" placeholder="name@firma.de" />
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-[#334155]">Gewünschte Leistung</label>
                <select name="leistung" className="mt-1.5 w-full rounded-xl border border-[#D8E2F2] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DDE9FF] bg-white">
                  <option>Recruiting &amp; Personalvermittlung</option>
                  <option>Vertrieb &amp; Kundenkontakt</option>
                  <option>Social Media &amp; Marketing</option>
                  <option>Web &amp; IT</option>
                  <option>Handwerk / Reinigung / Umzug / Saison</option>
                  <option>Noch unklar / Beratung</option>
                </select>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-[#334155]">Nachricht</label>
                <textarea name="nachricht" rows={4} className="mt-1.5 w-full rounded-xl border border-[#D8E2F2] px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DDE9FF]" placeholder="Worum geht es?" />
              </div>
              <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full text-white font-semibold py-3.5 rounded-full disabled:opacity-70">
                {status === "sending" ? "Wird gesendet…" : "Anfrage senden"}
              </button>
              {status === "ok" && <p className="mt-3 text-sm text-green-600 text-center">Danke! Ihre Anfrage ist angekommen – wir melden uns.</p>}
              {status === "error" && <p className="mt-3 text-sm text-red-600 text-center">Etwas ist schiefgelaufen. Bitte per E-Mail an khojastehtayfun@gmail.com.</p>}
              <p className="mt-3 text-xs text-[#8494AC] text-center">Mit dem Absenden stimmen Sie der Verarbeitung Ihrer Angaben zur Bearbeitung der Anfrage zu.</p>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[#E7EEFA]">
        <div className="max-w-6xl mx-auto px-5 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <svg width="30" height="30" viewBox="0 0 100 100"><circle cx="40" cy="50" r="26" fill="none" stroke="#2563EB" strokeWidth="9" /><circle cx="60" cy="50" r="26" fill="none" stroke="#60A5FA" strokeWidth="9" /></svg>
            <span className="font-bold">Bosphorus <span className="text-[#2563EB]">Connect</span></span>
          </div>
          <div className="flex gap-6 text-sm text-[#475569]">
            <a href="#" className="hover:text-[#2563EB]">Impressum</a>
            <a href="#" className="hover:text-[#2563EB]">Datenschutz</a>
            <a href="#" className="hover:text-[#2563EB]">LinkedIn</a>
            <a href="#" className="hover:text-[#2563EB]">XING</a>
          </div>
          <div className="text-sm text-[#8494AC]">© 2026 Bosphorus Connect</div>
        </div>
      </footer>
    </div>
  );
}