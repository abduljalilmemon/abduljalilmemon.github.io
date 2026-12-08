import { ArrowLeft } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { analyticsOn } from '../analytics';
import { LangToggle, useHref, useLang, useT, type L } from '../i18n';

// Privacy notice (GDPR Art. 13). Keep it in step with what the site really does:
// hosting (GitHub Pages), visitor stats (src/analytics.ts, shown only while switched on),
// browser storage (src/i18n.tsx, src/lib/flags.ts, src/lib/incident.ts) and email.

// The address is assembled at runtime so it never appears as one string in the HTML.
const parts = ['abduljaleelmemon3', '@', 'gmail.com'];

const UPDATED: L = { en: 'Last updated: December 2026', de: 'Stand: Dezember 2026' };

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-[#B600A8] underline-offset-4 hover:text-white">
      {children}
    </a>
  );
}

type Section = { id: string; heading: L; body: (email: string) => L<ReactNode> };

const sections: Section[] = [
  {
    id: 'controller',
    heading: { en: 'Who is responsible', de: 'Verantwortlicher' },
    body: email => {
      const mail = email ? <a href={`mailto:${email}`} className="underline decoration-[#B600A8] underline-offset-4 hover:text-white">{email}</a> : '…';
      return {
        en: <p>Abdul Jalil Memon, Cottbus, Germany. Email: {mail}</p>,
        de: <p>Abdul Jalil Memon, Cottbus, Deutschland. E-Mail: {mail}</p>,
      };
    },
  },
  {
    id: 'hosting',
    heading: { en: 'Hosting', de: 'Hosting' },
    body: () => ({
      en: (
        <>
          <p>
            This site is hosted on GitHub Pages by GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you open a page, your browser sends
            technical data to GitHub’s servers: your IP address, the date and time, the page requested, and your browser and operating system. GitHub needs this to deliver
            the page and may log IP addresses for security purposes. I have no access to these logs.
          </p>
          <p>
            GitHub is certified under the EU-U.S. Data Privacy Framework. Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in a secure and reliable website. Details:{' '}
            <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</Ext>.
          </p>
        </>
      ),
      de: (
        <>
          <p>
            Diese Website wird über GitHub Pages von GitHub, Inc. (88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA) bereitgestellt. Beim Aufruf einer Seite
            übermittelt Ihr Browser technische Daten an die Server von GitHub: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Seite sowie Browser und Betriebssystem.
            GitHub benötigt diese Daten, um die Seite auszuliefern, und kann IP-Adressen zu Sicherheitszwecken protokollieren. Ich habe keinen Zugriff auf diese Protokolle.
          </p>
          <p>
            GitHub ist nach dem EU-US Data Privacy Framework zertifiziert. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse an einer sicheren und
            zuverlässigen Website. Details: <Ext href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</Ext>.
          </p>
        </>
      ),
    }),
  },
  ...(analyticsOn
    ? [
        {
          id: 'stats',
          heading: { en: 'Visitor statistics', de: 'Besucherstatistik' },
          body: () => ({
            en: (
              <>
                <p>
                  I count visits with GoatCounter, operated by Martin Tournoij in Ireland; the data is stored on servers of Hetzner Online GmbH in Finland and Germany.
                  GoatCounter sets no cookies, stores nothing in your browser, and does not store IP addresses or the full browser identification.
                </p>
                <p>
                  It records which page was opened, the site you came from, browser and operating system, screen width, language, and country (derived from the IP address).
                  To tell new visits from repeat ones, it keeps a random ID linked to IP address and browser in memory only, for up to eight hours. I also count clicks on a
                  few links (CV download, email, LinkedIn, GitHub and other external links) as totals; the email address itself is not recorded. I only see totals, never
                  individual visitors.
                </p>
                <p>
                  Legal basis: Art. 6(1)(f) GDPR, my legitimate interest in knowing whether this site reaches people. You can object at any time (see “Your rights”);
                  blocking gc.zgo.at in your browser or using a content blocker also stops it. Details:{' '}
                  <Ext href="https://www.goatcounter.com/help/privacy">GoatCounter privacy policy</Ext>.
                </p>
              </>
            ),
            de: (
              <>
                <p>
                  Ich zähle Besuche mit GoatCounter, betrieben von Martin Tournoij in Irland; die Daten liegen auf Servern der Hetzner Online GmbH in Finnland und
                  Deutschland. GoatCounter setzt keine Cookies, speichert nichts in Ihrem Browser und speichert weder IP-Adressen noch die vollständige Browserkennung.
                </p>
                <p>
                  Erfasst werden die aufgerufene Seite, die verweisende Website, Browser und Betriebssystem, Bildschirmbreite, Sprache und Land (aus der IP-Adresse
                  abgeleitet). Um neue von wiederholten Besuchen zu unterscheiden, wird eine zufällige, mit IP-Adresse und Browser verknüpfte ID nur im Arbeitsspeicher
                  gehalten, höchstens acht Stunden. Zusätzlich zähle ich Klicks auf einige Links (Lebenslauf-Download, E-Mail, LinkedIn, GitHub und andere externe Links) als
                  Summen; die E-Mail-Adresse selbst wird nicht erfasst. Ich sehe nur Summen, nie einzelne Besucher.
                </p>
                <p>
                  Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse daran zu erfahren, ob diese Website Menschen erreicht. Sie können jederzeit
                  widersprechen (siehe „Ihre Rechte“); auch das Blockieren von gc.zgo.at im Browser oder ein Inhaltsblocker verhindert die Zählung. Details:{' '}
                  <Ext href="https://www.goatcounter.com/help/privacy">Datenschutzhinweise von GoatCounter</Ext>.
                </p>
              </>
            ),
          }),
        } satisfies Section,
      ]
    : []),
  {
    id: 'storage',
    heading: { en: 'Stored in your browser', de: 'Speicherung in Ihrem Browser' },
    body: () => ({
      en: (
        <p>
          This site uses no cookies. It keeps three small entries in your browser’s local storage so it can remember things you chose: your language (<code>jay.lang</code>)
          and your progress in the terminal game (<code>jay.flags</code>, <code>jay.incidents</code>). They never leave your device, and you can delete them in your browser
          settings at any time. Legal basis: § 25(2) no. 2 TDDDG, as they are needed for functions you use.
        </p>
      ),
      de: (
        <p>
          Diese Website verwendet keine Cookies. Sie legt drei kleine Einträge im lokalen Speicher Ihres Browsers ab, um Ihre Auswahl zu behalten: Ihre Sprache (
          <code>jay.lang</code>) und Ihren Fortschritt im Terminal-Spiel (<code>jay.flags</code>, <code>jay.incidents</code>). Sie verlassen Ihr Gerät nie und lassen sich
          jederzeit in den Browsereinstellungen löschen. Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG, da sie für von Ihnen genutzte Funktionen erforderlich sind.
        </p>
      ),
    }),
  },
  {
    id: 'content',
    heading: { en: 'Fonts and external links', de: 'Schriften und externe Links' },
    body: () => ({
      en: (
        <p>
          Fonts and images are served from this site itself; nothing is loaded from Google Fonts or other third parties{analyticsOn ? ' apart from the GoatCounter script described above' : ''}, and there are no embedded videos, maps or social
          media plugins. Links to LinkedIn, GitHub and project pages take you to other sites, whose privacy policies apply from then on.
        </p>
      ),
      de: (
        <p>
          Schriften und Bilder werden von dieser Website selbst ausgeliefert;{' '}
          {analyticsOn ? 'außer dem oben beschriebenen GoatCounter-Skript wird nichts' : 'nichts wird'} von Google Fonts oder anderen Dritten geladen, und es gibt keine eingebetteten
          Videos, Karten oder Social-Media-Plugins. Links zu LinkedIn, GitHub und Projektseiten führen zu anderen Websites, für die ab dann deren Datenschutzerklärungen gelten.
        </p>
      ),
    }),
  },
  {
    id: 'email',
    heading: { en: 'Contact by email', de: 'Kontakt per E-Mail' },
    body: () => ({
      en: (
        <p>
          If you email me, I use your address and message only to reply, and delete them when they are no longer needed. My mailbox is provided by Google (Gmail). Legal basis:
          Art. 6(1)(b) GDPR where your message concerns a job or project, otherwise Art. 6(1)(f) GDPR.
        </p>
      ),
      de: (
        <p>
          Wenn Sie mir eine E-Mail schreiben, verwende ich Ihre Adresse und Nachricht nur für die Antwort und lösche sie, sobald sie nicht mehr benötigt werden. Mein Postfach
          wird von Google (Gmail) bereitgestellt. Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO, wenn es um eine Stelle oder ein Projekt geht, sonst Art. 6 Abs. 1 lit. f DSGVO.
        </p>
      ),
    }),
  },
  {
    id: 'rights',
    heading: { en: 'Your rights', de: 'Ihre Rechte' },
    body: () => ({
      en: (
        <p>
          You have the right to access your data (Art. 15 GDPR), to have it corrected (Art. 16) or deleted (Art. 17), to restrict its processing (Art. 18), to data
          portability (Art. 20), and to object to processing based on legitimate interest (Art. 21). Just email me. You can also complain to a data protection authority, for
          example the one for Brandenburg: <Ext href="https://www.lda.brandenburg.de">Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht</Ext>.
        </p>
      ),
      de: (
        <p>
          Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
          (Art. 20) und Widerspruch gegen eine Verarbeitung auf Grundlage berechtigter Interessen (Art. 21). Eine E-Mail an mich genügt. Außerdem können Sie sich bei einer
          Datenschutzaufsichtsbehörde beschweren, zum Beispiel in Brandenburg:{' '}
          <Ext href="https://www.lda.brandenburg.de">Die Landesbeauftragte für den Datenschutz und für das Recht auf Akteneinsicht</Ext>.
        </p>
      ),
    }),
  },
];

export default function PrivacyPage() {
  const t = useT();
  const href = useHref();
  const { lang } = useLang();
  const [email, setEmail] = useState('');
  useEffect(() => setEmail(parts.join('')), []);

  return (
    <main className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]">
      <nav className="flex items-center justify-between gap-4 px-5 pt-6 sm:px-8 md:px-10 md:pt-8">
        <a href={href('/')} className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition-opacity hover:opacity-70 sm:text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t({ en: 'Back to home', de: 'Zur Startseite' })}
        </a>
        <LangToggle />
      </nav>

      <article className="mx-auto max-w-3xl px-5 pb-24 pt-16 sm:px-8 sm:pt-24">
        <h1 className="hero-heading font-black uppercase leading-none tracking-tight" style={{ fontSize: 'clamp(2.6rem, 9vw, 6rem)' }}>
          {t({ en: 'Privacy', de: 'Datenschutz' })}
        </h1>
        <p className="mt-6 text-base font-light leading-relaxed text-[#D7E2EA]/85 sm:text-lg">
          {t({
            en: 'What happens to your data when you visit this site. In short: no cookies, no tracking across sites, no forms.',
            de: 'Was mit Ihren Daten passiert, wenn Sie diese Website besuchen. Kurz gesagt: keine Cookies, kein seitenübergreifendes Tracking, keine Formulare.',
          })}
        </p>

        <div className="mt-14 flex flex-col gap-12">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="flex flex-col gap-4">
              <h2 id={`${s.id}-h`} className="flex items-baseline gap-4 font-black uppercase leading-none text-[#D7E2EA]" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
                <span className="text-sm font-medium tracking-widest text-[#B600A8] sm:text-base">{String(i + 1).padStart(2, '0')}</span>
                {t(s.heading)}
              </h2>
              <div className="flex flex-col gap-4 text-base font-light leading-relaxed text-[#D7E2EA]/85 sm:text-lg [&_code]:rounded [&_code]:bg-[#D7E2EA]/10 [&_code]:px-1.5 [&_code]:text-[0.9em]">
                {s.body(email)[lang]}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-16 text-xs uppercase tracking-widest text-[#D7E2EA]/50">{t(UPDATED)}</p>
      </article>
    </main>
  );
}
