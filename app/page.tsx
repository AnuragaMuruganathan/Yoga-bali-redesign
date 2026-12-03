import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";
import HeroMedia from "@/components/HeroMedia";
import ResponsiveImage from "@/components/ResponsiveImage";
import SiteHeader from "@/components/SiteHeader";

const programs = [
  {
    title: "200h Yogalehrer-Ausbildung",
    text: "21 Tage, drei Kraftorte, Yoga Alliance Zertifizierung",
    image: "teacher",
    alt: "Yogalehrerausbildung mit Beate McLatchie auf Bali",
    href: "#ausbildung",
    link: "Ausbildung entdecken",
    className: "program-card program-card-wide",
  },
  {
    title: "Yoga Retreats & Urlaub",
    text: "Zeit für dich, Bewegung, Regeneration und neue Energie.",
    image: "retreat",
    alt: "Yogapraxis während eines Retreats auf Bali",
    href: "#retreat",
    link: "Retreats entdecken",
    className: "program-card",
  },
  {
    title: "Persönlich mit Beate",
    text: "Online Yoga, private Begleitung und Mentoring.",
    image: "personal",
    alt: "Persönliche Yogastunde mit Beate auf Bali",
    href: "#praxis",
    link: "Praxis entdecken",
    className: "program-card",
  },
];

const principles = [
  ["Bali aus erster Hand", "Besondere Orte und authentische Begegnungen, gewachsen aus Beates Leben auf Bali seit 1991."],
  ["Kleine Gruppen", "Zeit für Fragen, persönliche Ausrichtung und deine individuelle Entwicklung."],
  ["Präzision trifft Tradition", "Anatomie und modernes Wissen verbunden mit der Weisheit des traditionellen Yoga."],
  ["Sicher & vertraut", "Ein erfahrenes Team und langjährige Partnerschaften begleiten dich vor Ort."],
];

const experiences = [
  ["bali-stay", "Unterkunft inmitten der balinesischen Reisfelder", "Kraftorte & Unterkunft", "experience-stay"],
  ["bali-culture", "Yogapraxis an einem balinesischen Tempeltor", "Tempel & Kultur", "experience-culture"],
  ["bali-food", "Rückzugsort in den Bergen von Batukaru", "Batukaru erleben", "experience-food"],
  ["bali-nature", "Baden an einem Wasserfall auf Bali", "Natur & Abenteuer", "experience-nature"],
] as const;

const voices = [
  {
    quote: "Die Tage und Wochen waren unglaublich gut durchdacht – mit warmer und liebevoller Leichtigkeit. Ich fühlte mich in jeder Sekunde gut aufgehoben.",
    name: "Lisa aus Innsbruck",
    image: "voice-lisa",
  },
  {
    quote: "Vom ersten Tag an spürte ich, wie sich alle liebevoll und mit echtem Interesse um mich kümmerten. Ich habe meinen Platz gefunden!",
    name: "Norbert aus Wien",
    image: "voice-norbert",
  },
  {
    quote: "Du hast mich gefördert, begleitet und mein höchstes Potenzial erkannt. Ich freue mich riesig auf meine weitere Reise.",
    name: "Andrea aus Tirol",
    image: "voice-andrea",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Zum Inhalt springen</a>
      <SiteHeader />
      <main id="main">
        <section id="home" className="section-frame hero" aria-labelledby="hero-title">
          <HeroMedia />
          <div className="hero-shade" aria-hidden="true" />
          <div className="shell hero-content">
            <div className="hero-copy">
              <h1 id="hero-title">Yogalehrer-<br />ausbildung<br />auf Bali</h1>
              <p>Authentisches Yoga, Retreats und persönliche Begleitung – seit 2005.</p>
              <div className="button-row">
                <a className="button button-light" href="#ausbildung">Ausbildung entdecken</a>
                <a className="button button-outline-light" href="#retreat">Retreats & Urlaub</a>
              </div>
            </div>
            <a className="hero-date" href="#termine">
              <span>Nächster Ausbildungsstart</span>
              <strong>2.–22. Februar 2027</strong>
              <span>Auf Deutsch, kleine Gruppe</span>
            </a>
          </div>
        </section>

        <section id="programme" className="section-frame section-light" aria-labelledby="programs-title">
          <div className="shell section-content">
            <div className="section-heading split-heading">
              <h2 id="programs-title">Dein Weg mit Yoga Bali</h2>
              <p>Wähle die Erfahrung, die zu deinem Weg passt.</p>
            </div>
            <div className="program-grid">
              {programs.map((program) => (
                <a className={program.className} href={program.href} key={program.title}>
                  <div className="program-image media-frame">
                    <ResponsiveImage name={program.image} alt={program.alt} sizes="(max-width: 767px) 100vw, 38vw" />
                  </div>
                  <div className="program-body">
                    <h3>{program.title}</h3>
                    <p>{program.text}</p>
                    <span className="text-link">{program.link}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="ausbildung" className="section-frame section-sand" aria-labelledby="training-title">
          <div className="shell section-content training-grid">
            <div className="training-image media-frame">
              <ResponsiveImage
                name="training"
                alt="Beate McLatchie in einer Yogaposition am Meer"
                sizes="(max-width: 767px) 100vw, 44vw"
                position="center"
              />
            </div>
            <div className="training-copy">
              <h2 id="training-title">200 Stunden, die bleiben</h2>
              <p className="lead">Fundiertes Yoga Wissen, persönliche Entwicklung und die Sicherheit, selbst zu unterrichten.</p>
              <div className="method-pillars">
                {["Hatha & Vinyasa", "Pranayama", "Meditation", "Anatomie", "Philosophie", "Ausrichtung", "Unterrichtspraxis", "Yoga im Alltag"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <div className="training-details">
                <div><strong>21 Tage</strong><span>Drei Kraftorte auf Bali</span></div>
                <div><strong>Yoga Alliance</strong><span>International anerkannt</span></div>
                <div><strong>Auf Deutsch</strong><span>Persönlich begleitet</span></div>
              </div>
              <a className="button button-dark" href="#termine">Termine & Kosten ansehen</a>
            </div>
          </div>
        </section>

        <section id="termine" className="section-frame section-light" aria-labelledby="dates-title">
          <div className="shell section-content">
            <div className="section-heading split-heading dates-heading">
              <div>
                <h2 id="dates-title">Termine & Kosten</h2>
                <p>200h Yogalehrerausbildung, 21 Tage, auf Deutsch</p>
              </div>
              <div className="date-options" aria-label="Ausbildungstermine 2027">
                <span>2.–22. Februar 2027</span>
                <span>2.–22. Mai 2027</span>
              </div>
            </div>
            <div className="pricing-layout">
              <div className="price-table-wrap">
                <table>
                  <caption>Preise für die 200h Ausbildung</caption>
                  <thead><tr><th scope="col">Angebot</th><th scope="col">Preis</th><th scope="col">Details</th></tr></thead>
                  <tbody>
                    <tr><th scope="row">Nur Ausbildung</th><td>€2.600</td><td>Frühbucher €2.400 bis 108 Tage vor Start</td></tr>
                    <tr><th scope="row">Unterkunft, Essen & Trips</th><td>€1.700</td><td>Doppelzimmer pro Person</td></tr>
                    <tr><th scope="row">Unterkunft, Essen & Trips</th><td>€2.300</td><td>Einzelzimmer</td></tr>
                    <tr className="featured-row"><th scope="row">Alles inklusive</th><td>€4.300</td><td>Doppelzimmer pro Person</td></tr>
                    <tr className="featured-row"><th scope="row">Alles inklusive</th><td>€4.900</td><td>Einzelzimmer</td></tr>
                  </tbody>
                </table>
                <p className="price-note">Anzahlung €500. Flüge, Transfers zwischen den Destinationen und Verpflegung an freien Tagen sind nicht enthalten.</p>
              </div>
              <div className="included-panel">
                <h3>Im Ausbildungspreis enthalten</h3>
                <ul>
                  <li>Yoga Alliance Zertifizierung</li>
                  <li>Komplettes Kursmaterial</li>
                  <li>Drei Inselausflüge</li>
                  <li>Persönliche Beratung</li>
                  <li>Sauna und Eisbad in Candidasa</li>
                  <li>Ein Monat Online Reset Stunden</li>
                </ul>
                <a className="button button-dark" href="#kontakt">Platz anfragen</a>
              </div>
            </div>
          </div>
        </section>

        <section id="retreat" className="section-frame section-sand" aria-labelledby="retreat-title">
          <div className="shell section-content retreat-grid">
            <div className="retreat-image media-frame">
              <ResponsiveImage name="retreat-main" alt="Yoga Bali Gruppe bei einer Yogapraxis in der Natur" sizes="(max-width: 767px) 100vw, 54vw" />
            </div>
            <div className="retreat-copy">
              <h2 id="retreat-title">Ankommen.<br />Atmen. Sein.</h2>
              <p className="lead">Yoga Urlaub und Retreats mit Bewegung, Meditation, balinesischer Kultur und Zeit für dich.</p>
              <div className="retreat-options">
                <div><span>Yoga Urlaub, 7 Tage</span><strong>€550</strong></div>
                <div><span>Yoga Urlaub, 21 Tage</span><strong>€1.500</strong></div>
                <div><span>Bali Retreat, 20.–26. März 2027</span><strong>€2.500</strong></div>
              </div>
              <p className="small-copy">Yoga Urlaub parallel zur Ausbildung: 2.–22. Februar oder 2.–22. Mai 2027. Unterkunft und Verpflegung können dazugebucht werden.</p>
              <a className="button button-dark" href="#kontakt">Retreat anfragen</a>
            </div>
          </div>
        </section>

        <section id="praxis" className="section-frame section-light" aria-labelledby="practice-title">
          <div className="shell section-content practice-grid">
            <div className="practice-copy">
              <h2 id="practice-title">Online & persönlich mit Beate</h2>
              <p className="lead">Yoga, das auf dich zugeschnitten ist – zu Hause, auf Bali oder in einer privaten Stunde.</p>
              <div className="practice-prices">
                <div><h3>Reset Online</h3><p>Montags um 6:30, 90 Minuten</p><strong>€18 pro Stunde, 10er Block €150</strong></div>
                <div><h3>Privatstunde</h3><p>Online oder persönlich, individuelle Begleitung</p><strong>60 Minuten €80, 90 Minuten €100</strong></div>
              </div>
              <a className="button button-dark" href="https://wa.me/436766158463" target="_blank" rel="noreferrer">Termin per WhatsApp anfragen</a>
            </div>
            <div className="practice-image media-frame">
              <ResponsiveImage name="method" alt="Beate erklärt Yoga-Theorie in einer kleinen Gruppe" sizes="(max-width: 767px) 100vw, 45vw" />
            </div>
          </div>
        </section>

        <section id="beate" className="section-frame section-sand" aria-labelledby="beate-title">
          <div className="shell section-content beate-grid">
            <div className="beate-image media-frame">
              <ResponsiveImage name="beate" alt="Beate McLatchie, Gründerin und leitende Lehrerin von Yoga Bali" sizes="(max-width: 767px) 100vw, 35vw" position="center top" />
            </div>
            <div className="beate-copy">
              <h2 id="beate-title">Beate McLatchie</h2>
              <h3>Leitende Lehrerin und Gründerin von Yoga Bali</h3>
              <p className="lead">Ihr Unterricht verbindet Präzision mit Menschlichkeit, fundiertes Wissen mit gelebter Erfahrung – und Yoga mit dem echten Leben.</p>
              <p>Seit 1991 ist Bali ihre Heimat. Hatha, Vinyasa und therapeutische Ansätze treffen auf Pranayama, Meditation und ein tiefes Verständnis für die Insel und ihre Menschen.</p>
              <div className="beate-facts">
                <span>E-RYT 500</span><span>Über 30 Jahre Yoga</span><span>Deutsch & Englisch</span>
              </div>
              <a className="button button-dark" href="#kontakt">Kontakt aufnehmen</a>
            </div>
          </div>
        </section>

        <section id="bali" className="section-frame section-light" aria-labelledby="bali-title">
          <div className="shell section-content">
            <div className="section-heading split-heading">
              <h2 id="bali-title">Bali mit allen Sinnen</h2>
              <p>Kultur, Natur, besondere Kraftorte und echte Begegnungen.</p>
            </div>
            <div className="experience-grid">
              {experiences.map(([image, alt, title, className]) => (
                <figure className={`experience-card ${className}`} key={title}>
                  <div className="experience-image media-frame">
                    <ResponsiveImage name={image} alt={alt} sizes="(max-width: 767px) 100vw, 35vw" />
                  </div>
                  <figcaption>{title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="methode" className="section-frame method-section" aria-labelledby="method-title">
          <div className="shell section-content method-layout">
            <div className="method-copy">
              <div className="section-heading split-heading">
                <h2 id="method-title">Warum Yoga Bali?</h2>
                <p>Von der Matte ins Leben.</p>
              </div>
              <div className="principles-grid">
                {principles.map(([title, text]) => (
                  <div key={title}><h3>{title}</h3><p>{text}</p></div>
                ))}
              </div>
              <div className="method-facts">
                <span>Bali ist seit 1991 Heimat</span>
                <span>Yoga Bali seit 2005</span>
                <span>10.000+ Unterrichtsstunden</span>
              </div>
            </div>
            <div className="method-wheel" aria-hidden="true"><div /></div>
          </div>
        </section>

        <section id="stimmen" className="section-frame voices-section" aria-labelledby="voices-title">
          <div className="shell section-content">
            <div className="section-heading split-heading">
              <h2 id="voices-title">Stimmen unserer Schüler:innen</h2>
              <p>Persönliche Erfahrungen mit Yoga Bali.</p>
            </div>
            <div className="voices-grid">
              {voices.map((voice) => (
                <blockquote key={voice.name}>
                  <p>“{voice.quote}”</p>
                  <div className="voice-image media-frame">
                    <ResponsiveImage name={voice.image} alt={`${voice.name}, Yoga Bali Teilnehmer:in`} sizes="(max-width: 767px) 100vw, 30vw" position="center 30%" />
                  </div>
                  <p className="voice-name">{voice.name}</p>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-frame section-light" aria-labelledby="faq-title">
          <div className="shell section-content">
            <div className="section-heading split-heading">
              <h2 id="faq-title">Häufige Fragen</h2>
              <p>Die wichtigsten Antworten vor deiner Anmeldung.</p>
            </div>
            <FaqAccordion />
          </div>
        </section>

        <section id="kontakt" className="section-frame contact-section" aria-labelledby="contact-title">
          <div className="contact-media media-frame">
            <ResponsiveImage name="contact" alt="Individuelle Ausrichtung während einer Yoga Bali Ausbildung" sizes="100vw" position="center 40%" />
          </div>
          <div className="contact-shade" aria-hidden="true" />
          <div className="shell section-content contact-content">
            <h2 id="contact-title">Bereit für deine Yoga-Reise?</h2>
            <p>Erzähle uns, welches Programm dich interessiert. Wir antworten persönlich.</p>
            <div className="button-row contact-actions">
              <a className="button button-light" href="mailto:info@yogabali.com?subject=Anfrage%20Yoga%20Bali">E-Mail schreiben</a>
              <a className="button button-outline-light" href="https://wa.me/436766158463" target="_blank" rel="noreferrer">WhatsApp öffnen</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-content">
          <div className="footer-main">
            <a className="footer-brand" href="#home" aria-label="Zurück zum Seitenanfang">
              <Image src="/images/logo.webp" alt="" width={52} height={52} loading="lazy" unoptimized />
              <span>Yoga Bali</span>
            </a>
            <nav className="footer-nav" aria-label="Fußzeilennavigation">
              <a href="#ausbildung">Ausbildung</a>
              <a href="#termine">Termine & Kosten</a>
              <a href="#retreat">Retreats</a>
              <a href="#praxis">Online & Privat</a>
              <a href="#faq">Fragen & Antworten</a>
              <a href="#kontakt">Anmelden</a>
            </nav>
            <div className="footer-contact">
              <a href="mailto:info@yogabali.com">info@yogabali.com</a>
              <a href="https://wa.me/436766158463" target="_blank" rel="noreferrer">+43 676 6158463</a>
            </div>
            <div className="footer-social">
              <a href="https://www.instagram.com/_yoga_bali" target="_blank" rel="noreferrer">Instagram</a>
              <a href="https://www.facebook.com/YogaBaliBeate" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.youtube.com/@beatemclatchie8899/videos" target="_blank" rel="noreferrer">YouTube</a>
            </div>
          </div>
          <div className="footer-bottom"><span>© 2026 Yoga Bali</span><span>Authentisches Yoga. Persönliche Begleitung.</span></div>
        </div>
      </footer>
    </>
  );
}
