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
      <div className="max-w-6xl mx-auto px-6 py-12 lg:py-20 flex flex-col gap-10">
        {/* Poster Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-4 text-light-on-surface-variant">
          <span className="font-label text-xs tracking-widest uppercase">
            SUPPORT DESK &nbsp;|&nbsp; FAQ &amp; CONTACT
          </span>
          <span className="font-label text-xs tracking-widest uppercase text-light-secondary font-semibold">
            COORDINATION &nbsp;|&nbsp; SAFEGUARDING
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Team Contacts & Interactive FAQ */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h2 className="poster-section-title text-light-on-surface uppercase text-balance">
                QUESTIONS
                <br />
                <span className="text-light-secondary">BEFORE YOU FLY?</span>
              </h2>
              <p className="font-body text-[15px] text-light-on-surface-variant mt-2">
                Reach out to our coordination, welfare, and safeguarding team anytime.
              </p>
            </div>

            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {TEAM_CONTACTS.map((contact) => (
                <div key={contact.name} className="py-4 flex flex-col gap-1">
                  <span
                    className={`font-label text-xs font-semibold ${
                      contact.accentTone === 'primary'
                        ? 'text-light-primary'
                        : 'text-light-tertiary'
                    }`}
                  >
                    {contact.role}
                  </span>
                  <p className="font-title text-lg font-bold text-light-on-surface">
                    {contact.name}
                  </p>
                  <p className="font-body text-xs text-light-on-surface-variant">
                    {contact.detail}
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-body text-sm text-light-secondary hover:underline self-start mt-0.5"
                  >
                    {contact.email}
                  </a>
                </div>
              ))}
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-semibold uppercase tracking-wider text-light-primary">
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
                        className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-light-surface-bright transition-colors cursor-pointer"
                      >
                        <span className="font-title text-sm font-bold text-light-on-surface">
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
                        <div className="px-4 pb-4 pt-0.5 font-body text-xs leading-relaxed text-light-on-surface-variant">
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
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-light-outline-variant bg-white p-6 lg:p-8 flex flex-col gap-5"
            >
              <div className="border-b border-light-outline-variant pb-4">
                <h3 className="font-title text-xl font-bold text-light-on-surface">
                  Send a Note to Coordination
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant mt-1">
                  Dietary needs, accessibility requests, flight timing, or reimbursement questions.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-light-on-surface">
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
                    className="w-full rounded-md border border-light-outline-variant bg-white px-4 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-sm font-semibold text-light-on-surface">
                    Email address
                  </span>
                  <div className="relative flex items-center">
                    <Mail
                      className="h-4 w-4 absolute left-3.5 text-light-on-surface-variant pointer-events-none"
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
                      placeholder="you@organization.org"
                      inputMode="email"
                      className="w-full rounded-md border border-light-outline-variant bg-white pl-10 pr-4 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-semibold text-light-on-surface">
                  Topic
                </span>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-md border border-light-outline-variant bg-white px-4 py-2.5 font-body text-sm text-light-on-surface focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                >
                  <option value="Travel & Airport Transfer">Travel &amp; Airport Transfer</option>
                  <option value="Dietary & Accessibility Needs">
                    Dietary &amp; Accessibility Needs
                  </option>
                  <option value="Reimbursement & Documents">Reimbursement &amp; Documents</option>
                  <option value="Sessions & Safeguarding">Sessions &amp; Safeguarding</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-sm font-semibold text-light-on-surface">
                  Your question or note
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Ask about travel, dietary needs, accessibility, or sessions..."
                  className="w-full rounded-md border border-light-outline-variant bg-white px-4 py-2.5 font-body text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>

              {errorText && (
                <p role="alert" className="font-body text-sm font-medium text-light-secondary">
                  {errorText}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3.5 text-white font-label text-sm font-semibold transition-transform duration-200 hover:scale-[1.02] hover:bg-light-primary-container cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-2 font-body text-sm font-medium text-light-tertiary"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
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
