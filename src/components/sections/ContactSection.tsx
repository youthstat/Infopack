import { CheckCircle2, ChevronDown, Mail, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { FAQ_ITEMS, TEAM_CONTACTS } from '../../data/infopackData';

export function ContactSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Travel & Airport Transfer');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorText('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorText('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 5) {
      setErrorText('Please write a brief question or note for the team.');
      return;
    }

    setErrorText('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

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
            COORDINATION &nbsp;|&nbsp; SAFEGUARDING
          </span>
        </div>

        <div className="grid grid-cols-12 gap-6 items-start">
          {/* Left Column: Team Contacts & Interactive FAQ */}
          <div className="col-span-5 flex flex-col gap-3.5">
            <div>
              <h2 className="poster-section-title text-light-on-surface uppercase text-balance">
                QUESTIONS
                <br />
                <span className="text-light-secondary">BEFORE YOU FLY?</span>
              </h2>
              <p className="font-body text-[0.8125rem] leading-snug text-light-on-surface-variant mt-1.5">
                Reach out to our coordination, welfare, and safeguarding team anytime.
              </p>
            </div>

            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {TEAM_CONTACTS.map((contact) => (
                <div key={contact.name} className="py-2.5 flex flex-col gap-0.5">
                  <span
                    className={`font-label text-[0.6875rem] font-semibold leading-tight ${
                      contact.accentTone === 'primary'
                        ? 'text-light-primary'
                        : 'text-light-tertiary'
                    }`}
                  >
                    {contact.role}
                  </span>
                  <p className="font-title text-sm font-bold text-light-on-surface leading-tight">
                    {contact.name}
                  </p>
                  <p className="font-body text-[0.6875rem] text-light-on-surface-variant leading-snug">
                    {contact.detail}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-body text-xs text-light-secondary hover:underline self-start mt-0.5 break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              ))}
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[0.6875rem] font-semibold uppercase tracking-wider text-light-primary">
                Quick Answers (FAQ)
              </span>
              <div className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-lg bg-white overflow-hidden">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId((prev) => (prev === faq.id ? '' : faq.id))}
                        aria-expanded={isOpen}
                        className="w-full px-3 py-2 text-left flex items-center justify-between gap-2 hover:bg-light-surface-bright transition-colors cursor-pointer"
                      >
                        <span className="font-title text-xs font-bold text-light-on-surface leading-tight">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 text-light-on-surface-variant shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-2.5 pt-0.5 font-body text-[0.6875rem] leading-snug text-light-on-surface-variant">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-light-outline-variant bg-white p-5 flex flex-col gap-3.5"
            >
              <div className="border-b border-light-outline-variant pb-2.5">
                <h3 className="font-title text-base font-bold text-light-on-surface">
                  Send a Note to Coordination
                </h3>
                <p className="font-body text-xs text-light-on-surface-variant mt-0.5 leading-snug">
                  Dietary needs, accessibility requests, flight timing, or reimbursement questions.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Full name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded border border-light-outline-variant bg-white px-3 py-1.5 font-body text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-xs font-semibold text-light-on-surface">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="h-3.5 w-3.5 absolute left-2.5 text-light-on-surface-variant pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSubmitted(false);
                      }}
                      placeholder="you@org.org"
                      inputMode="email"
                      className="w-full rounded border border-light-outline-variant bg-white pl-8 pr-3 py-1.5 font-body text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface">
                  Topic
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-white px-3 py-1.5 font-body text-xs text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                >
                  <option value="Travel & Airport Transfer">Travel &amp; Airport Transfer</option>
                  <option value="Dietary & Accessibility Needs">
                    Dietary &amp; Accessibility Needs
                  </option>
                  <option value="Reimbursement & Documents">Reimbursement &amp; Documents</option>
                  <option value="Sessions & Safeguarding">Sessions &amp; Safeguarding</option>
                </select>
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-xs font-semibold text-light-on-surface">
                  Your question or note
                </span>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Ask about travel, dietary needs, accessibility, or sessions..."
                  className="w-full rounded border border-light-outline-variant bg-white px-3 py-1.5 font-body text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>

              {errorText && (
                <p role="alert" className="font-body text-xs font-medium text-light-secondary">
                  {errorText}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-4 py-2 text-white font-label text-xs font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-light-tertiary"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Message noted, thank you! Our team will reply via email.</span>
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
