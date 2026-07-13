import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutzerklärung – Bosphorus Connect",
  description: "Informationen zur Verarbeitung personenbezogener Daten nach DSGVO.",
};

export default function Datenschutz() {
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
        <h1 className="text-4xl font-bold tracking-tight">Datenschutzerklärung</h1>
        <p className="mt-3 text-[#475569]">
          Diese Erklärung informiert Sie über die Verarbeitung personenbezogener Daten bei der Nutzung
          dieser Website sowie im Rahmen unserer Vermittlungstätigkeit.
        </p>

        <section className="mt-12">
          <h2 className="text-xl font-bold">1. Verantwortlicher</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:<br /><br />
            Tayfun Khojasteh Vahabzadeh<br />
            Am Tierpark 5<br />
            52477 Alsdorf<br />
            Deutschland<br />
            E-Mail:{" "}
            <a href="mailto:khojastehtayfun@gmail.com" className="text-[#2563EB] hover:underline">
              khojastehtayfun@gmail.com
            </a>
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">2. Aufruf der Website und Server-Logs</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Diese Website wird bei der Vercel Inc. (340 S Lemon Ave #4133, Walnut, CA 91789, USA)
            gehostet. Beim Aufruf werden automatisch technische Zugriffsdaten verarbeitet, darunter
            IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene Seite, übertragene Datenmenge,
            Referrer sowie Browser- und Betriebssystem-Informationen. Diese Daten sind für die
            sichere und stabile Bereitstellung der Website erforderlich.
          </p>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer
            technisch fehlerfreien Darstellung). Mit Vercel besteht ein Vertrag zur
            Auftragsverarbeitung. Die Übermittlung in die USA erfolgt auf Grundlage der
            EU-Standardvertragsklauseln.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">3. Kontaktaufnahme</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Wenn Sie uns über das Kontaktformular oder per E-Mail kontaktieren, verarbeiten wir die
            von Ihnen angegebenen Daten (z. B. Name, Firma, E-Mail-Adresse, Nachrichteninhalt) zur
            Bearbeitung Ihrer Anfrage.
          </p>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Das Kontaktformular wird technisch über den Dienst Web3Forms (Santoshi Softworks LLP)
            abgewickelt, der die Formulardaten an uns weiterleitet. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. b DSGVO (Anbahnung bzw. Durchführung eines Vertragsverhältnisses) sowie Art. 6 Abs. 1
            lit. f DSGVO (Bearbeitung von Anfragen). Die Daten werden gelöscht, sobald die Anfrage
            abschließend bearbeitet ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">4. Speicherung und E-Mail-Kommunikation</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Für die Verwaltung von Anfragen, die E-Mail-Kommunikation sowie die Speicherung von
            Unterlagen nutzen wir Google Workspace (Google Ireland Limited, Gordon House, Barrow
            Street, Dublin 4, Irland). Mit Google besteht ein Vertrag zur Auftragsverarbeitung.
            Soweit dabei eine Übermittlung in die USA erfolgt, geschieht dies auf Grundlage der
            EU-Standardvertragsklauseln.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">5. Bewerber- und Kandidatendaten im Rahmen der Vermittlung</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Kern unserer Tätigkeit ist die Vermittlung von Arbeitskräften an Unternehmen im
            DACH-Raum. Hierzu verarbeiten wir personenbezogene Daten von Kandidatinnen und Kandidaten,
            insbesondere Kontaktdaten, Lebensläufe, Qualifikations- und Zeugnisnachweise sowie
            Sprachkenntnisse. Diese Daten werden ausschließlich zum Zweck der Vermittlung an
            potenzielle Arbeitgeber im DACH-Raum verarbeitet und weitergegeben.
          </p>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Die Verarbeitung und Weitergabe erfolgt auf Grundlage der ausdrücklichen Einwilligung der
            betroffenen Person nach Art. 6 Abs. 1 lit. a DSGVO sowie zur Anbahnung eines
            Beschäftigungsverhältnisses nach Art. 6 Abs. 1 lit. b DSGVO. Kandidatinnen und Kandidaten
            werden vor der Weitergabe ihrer Daten über den Empfänger und den Zweck informiert und
            willigen in die Weitergabe ein. Die Einwilligung kann jederzeit mit Wirkung für die
            Zukunft widerrufen werden.
          </p>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Soweit Kandidatendaten aus einem Land außerhalb der Europäischen Union stammen oder dorthin
            übermittelt werden, für das kein Angemessenheitsbeschluss der Europäischen Kommission
            vorliegt, erfolgt die Übermittlung auf Grundlage geeigneter Garantien im Sinne des Art. 46
            DSGVO, insbesondere der Standardvertragsklauseln der Europäischen Kommission.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">6. Empfänger und Weitergabe</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Eine Weitergabe personenbezogener Daten erfolgt ausschließlich, soweit dies zur Erfüllung
            unserer Leistungen erforderlich ist (insbesondere Weitergabe von Kandidatenprofilen an
            anfragende Unternehmen im Rahmen der Vermittlung) oder eine gesetzliche Verpflichtung
            besteht. Im Übrigen setzen wir die oben genannten Dienstleister als Auftragsverarbeiter
            ein.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">7. Speicherdauer</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Wir verarbeiten personenbezogene Daten nur so lange, wie es für die genannten Zwecke
            erforderlich ist oder gesetzliche Aufbewahrungsfristen dies vorsehen. Anschließend werden
            die Daten gelöscht.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">8. Ihre Rechte</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung
            (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit
            (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO). Eine erteilte
            Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen.
          </p>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Zur Ausübung Ihrer Rechte genügt eine formlose Nachricht an die oben genannte
            E-Mail-Adresse.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">9. Beschwerderecht</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Zuständig
            ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen,
            Kavalleriestraße 2–4, 40213 Düsseldorf.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">10. Aktualität</h2>
          <p className="mt-3 text-[#334155] leading-relaxed">
            Diese Datenschutzerklärung hat den Stand Juli 2026. Durch die Weiterentwicklung unseres
            Angebots oder geänderte gesetzliche Vorgaben kann eine Anpassung erforderlich werden.
          </p>
        </section>

        <div className="mt-16 pt-8 border-t border-[#E7EEFA]">
          <Link href="/" className="text-[#2563EB] hover:underline text-sm">Zurück zur Startseite</Link>
        </div>
      </main>
    </div>
  );
}