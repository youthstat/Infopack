import { ChevronDown, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, TEAM_CONTACTS } from '../../data/infopackData';

export function ContactSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="contact"
      className="bg-light-surface-container-low border-t border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col gap-5">
        {/* Poster Metadata Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-light-outline-variant pb-2.5 text-light-on-surface-variant">
          <span className="font-label text-[0.6875rem] tracking-widest uppercase whitespace-nowrap">
            SUPPORT DESK &nbsp;|&nbsp; FAQ &amp; CONTACT
          </span>
          <span className="font-label text-[0.6875rem] tracking-widest uppercase text-light-secondary font-semibold whitespace-nowrap">
            STAY CONNECTED &nbsp;|&nbsp; COORDINATION
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left Column: Organizer Contacts (Stay Connected) */}
          <div className="col-span-5 flex flex-col gap-3.5">
            <div>
              <h2 className="poster-section-title text-light-on-surface uppercase text-balance">
                QUESTIONS
                <br />
                <span className="text-light-secondary">BEFORE YOU FLY?</span>
              </h2>
              <p className="font-body text-[0.8125rem] leading-snug text-light-on-surface-variant mt-1.5">
                Reach out to our coordination team anytime via email.
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-light-primary">
                Stay Connected
              </span>
              <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
                {TEAM_CONTACTS.map((contact) => (
                  <div key={contact.name} className="py-3 flex flex-col gap-1">
                    <p
                      className={`font-title text-sm font-bold leading-tight ${
                        contact.accentTone === 'primary'
                          ? 'text-light-primary'
                          : 'text-light-tertiary'
                      }`}
                    >
                      {contact.name}
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-1.5 font-body text-xs text-light-secondary hover:underline self-start break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{contact.email}</span>
                    </a>
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-light-on-surface hover:text-light-primary hover:underline self-start"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-light-on-surface-variant" aria-hidden="true" />
                        <span>{contact.phone}</span>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Quick Answers (FAQ) Accordion */}
          <div className="col-span-7 flex flex-col gap-2">
            <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-light-primary">
              Quick Answers (FAQ)
            </span>
            <div className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-xl bg-white overflow-hidden">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 hover:bg-light-surface-bright transition-colors cursor-pointer"
                    >
                      <span className="font-title text-sm font-bold text-light-on-surface leading-tight">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-light-on-surface-variant shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-0.5 font-body text-xs leading-relaxed text-light-on-surface-variant">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
