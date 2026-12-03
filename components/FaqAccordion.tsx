"use client";

import { useState } from "react";

const questions = [
  {
    question: "Was umfasst die 200h Ausbildung?",
    answer:
      "Praxis, Anatomie, Philosophie, Pranayama, Meditation und Unterrichtsmethodik. Praktische und theoretische Prüfungen sind Teil des Abschlusses.",
  },
  {
    question: "Wie sieht ein typischer Ausbildungstag aus?",
    answer:
      "Yogapraxis am Morgen, Theorie und Methodik am Tag, sowie Meditation oder restorative Praxis am Abend. Freie Tage und Ausflüge wechseln das Programm ab.",
  },
  {
    question: "Wie lange dauert die Ausbildung?",
    answer:
      "Die deutschsprachige 200h Yogalehrerausbildung umfasst 21 Tage an drei ausgewählten Kraftorten auf Bali.",
  },
  {
    question: "Ist das Zertifikat international anerkannt?",
    answer:
      "Ja. Die Ausbildung ist Yoga Alliance zertifiziert. Nach erfolgreichem Abschluss kannst du dich international als Yogalehrer:in registrieren.",
  },
  {
    question: "Kann ich als Anfänger:in an einem Retreat teilnehmen?",
    answer:
      "Ja. Die Retreats und Yoga Urlaube sind offen für verschiedene Erfahrungsstufen. Beate passt die Praxis persönlich an.",
  },
  {
    question: "In welcher Sprache findet das Programm statt?",
    answer:
      "Die hier gezeigten 200h Ausbildungen und die begleitenden Yoga Urlaube im Februar und Mai 2027 werden auf Deutsch geleitet.",
  },
];

export default function FaqAccordion() {
  const [openItems, setOpenItems] = useState<Set<number>>(() => new Set([0]));

  const toggle = (index: number) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="faq-grid">
      {questions.map((item, index) => {
        const open = openItems.has(index);
        const answerId = `faq-answer-${index}`;
        return (
          <div className={`faq-item${open ? " is-open" : ""}`} key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={answerId} className="faq-answer" hidden={!open}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
