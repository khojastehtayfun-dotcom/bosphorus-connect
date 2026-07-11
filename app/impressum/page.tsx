import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum – Bosphorus Connect",
  description: "Anbieterkennzeichnung nach § 5 DDG.",
};

export default function Impressum() {
  return (
    <div className="bg-white text-[#0F172A] min-h-screen">
      <header className="border-b border-[#E9EFF9]">
        <div className="max-w-3xl mx-auto px-5 h-16 flex items-center">
          <Link href="/" className="flex items-center gap-2.5">
            <svg width="30" height="30" viewBox="0 0 100 100" aria-hidden>
              <circle cx="40" cy="50" r="26" fill="none" stroke="#2563EB" strokeWidth="9" />
              <circle cx="60" cy="50" r="26" fill="none" stroke="#60A5FA" strokeWidth="9" />
            </svg>
            <span className="font-bold tracking-tight">Bosphorus <span className="text-[#2563EB]">Connect</span></span>
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-16">
        <h1 className="text-4xl font-bold tracking-tight">Impressum</h1>
        <p className="mt-3 text-[#475569]">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).</p>

        <section className="mt-12">
          <h2 className="text-lg font-semibold">Anbieter</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Tayfun Khojasteh Vahabzadeh<br />
            Einzelunternehmen<br />
            Am Tierpark 5<br />
            52477 Alsdorf<br />
            Deutschland
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Kontakt</h2>
          <p className="mt-3 text-[#334155]">
            E-Mail:{" "}
            <a href="mailto:khojastehtayfun@gmail.com" className="text-[#2563EB] hover:underline">
              khojastehtayfun@gmail.com
            </a>
          </p>
          <p className="mt-4 text-sm text-[#64748B] leading-relaxed">
            Anfragen über die vorstehende E-Mail-Adresse sowie über das Kontaktformular werden
            werktags in der Regel innerhalb weniger Stunden beantwortet.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Umsatzsteuer-Identifikationsnummer</h2>
          <p className="mt-3 text-[#334155]">
            Gemäß § 27 a Umsatzsteuergesetz:<br />
            DE436102245
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Tätigkeit</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Private Arbeitsvermittlung sowie damit verbundene Dienstleistungen. Die private
            Arbeitsvermittlung ist in Deutschland erlaubnisfrei. Eine Erlaubnis zur
            Arbeitnehmerüberlassung nach dem AÜG besteht nicht und ist für die angebotenen
            Leistungen nicht erforderlich.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Zuständige Aufsichtsbehörde</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Stadt Alsdorf – Gewerbeamt<br />
            Hubertusstraße 17<br />
            52477 Alsdorf
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Verantwortlich für den Inhalt</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Nach § 18 Abs. 2 Medienstaatsvertrag (MStV):<br />
            Tayfun Khojasteh Vahabzadeh, Anschrift wie oben.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Streitbeilegung</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
            Verbraucherschlichtungsstelle teilzunehmen. Unsere Leistungen richten sich
            ausschließlich an Unternehmen.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Haftung für Inhalte</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen
            Gesetzen verantwortlich. Wir sind nicht verpflichtet, übermittelte oder gespeicherte
            fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine
            rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
            Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine
            diesbezügliche Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten
            Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen entfernen
            wir diese Inhalte umgehend.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Haftung für Links</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen
            Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
            oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung
            auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren nicht erkennbar. Eine
            permanente inhaltliche Kontrolle ist ohne konkrete Anhaltspunkte einer Rechtsverletzung
            nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen entfernen wir derartige Links
            umgehend.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">Urheberrecht</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen
            dem deutschen Urheberrecht. Beiträge Dritter sind als solche gekennzeichnet.
            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der
            Grenzen des Urheberrechts bedürfen unserer schriftlichen Zustimmung.
          </p>
        </section>

        <div className="mt-16 pt-8 border-t border-[#E7EEFA]">
          <Link href="/" className="text-[#2563EB] hover:underline text-sm">Zurück zur Startseite</Link>
        </div>
      </main>
    </div>
  );
}