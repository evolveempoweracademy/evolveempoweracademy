"use client";

import React, { useEffect, useRef, useState } from "react";
import { FAQS, SITE } from "@/data/site-data";
import { useConsultation } from "@/components/ConsultationContext";
import "./style.css";

interface FaqEntry {
  q: string;
  a: string;
}

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      <span />
      <svg viewBox="0 0 16 16">
        <path d="m6 4 4 4-4 4" />
      </svg>
    </span>
  );
}

function QuestionRow({
  item,
  index,
  open,
  onSelect,
}: {
  item: FaqEntry;
  index: number;
  open: boolean;
  onSelect: () => void;
}) {
  const answerRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLSpanElement>(null);
  const [sizes, setSizes] = useState({ question: 27, answer: 72 });

  useEffect(() => {
    const answerEl = answerRef.current;
    const questionEl = questionRef.current;
    if (!answerEl || !questionEl) return;

    const observer = new ResizeObserver(() => {
      setSizes({
        question: questionEl.offsetHeight,
        answer: answerEl.scrollHeight,
      });
    });

    observer.observe(answerEl);
    observer.observe(questionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      className={`faq-item ${open ? "is-open" : ""}`}
      style={{ height: 49 + sizes.question + (open ? sizes.answer + 12 : 1) }}
    >
      <button
        type="button"
        className="question"
        onClick={onSelect}
        aria-expanded={open}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span ref={questionRef}>{item.q}</span>
        <svg className="plus" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 6.75v10.5M6.75 12h10.5" />
        </svg>
      </button>
      <div
        className="answer"
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        inert={!open}
        style={{ top: 24 + sizes.question + 12 }}
      >
        <div ref={answerRef}>
          <p>{item.a}</p>
        </div>
      </div>
    </article>
  );
}

export function FrequentlyAskedQuestions() {
  const { openModal } = useConsultation();
  const [active, setActive] = useState<number | null>(0);

  return (
    <div className="frequently-asked-questions-root">
      <section className="faq-section" aria-labelledby="faq-title">
        <div className="content">
          <div className="intro">
            <div className="copy">
              <h2 id="faq-title" className="faq-title">
                Frequently asked questions
              </h2>
              <p>Answers to what students ask most before joining.</p>
            </div>
            <div className="actions">
              <button
                type="button"
                className="cta primary"
                onClick={() => openModal()}
              >
                Book Consultation
                <Arrow />
              </button>
              <a
                className="cta secondary"
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
                <Arrow />
              </a>
            </div>
          </div>

          <div className="questions">
            {FAQS.map((item, index) => (
              <QuestionRow
                key={item.q}
                item={item}
                index={index}
                open={active === index}
                onSelect={() => setActive(active === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
