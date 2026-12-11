import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/flyingJuristData';

interface ConsultationDrawerProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

const PRACTICE_TOPICS = [
  'Regulatory Advisory',
  'Market Development',
  'Data and Intelligence',
  'Policy Research',
  'Aviation Indaba',
  'Aviation Law Moot Court Competition',
  'Future of Aviation in Africa Magazine',
];

export const ConsultationDrawer: React.FC<ConsultationDrawerProps> = ({
  isOpen,
  initialTopic,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(PRACTICE_TOPICS[0]);
  const [summary, setSummary] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      const matched = PRACTICE_TOPICS.find((t) =>
        t.toLowerCase().includes(initialTopic.toLowerCase().slice(0, 12))
      );
      setTopic(matched || initialTopic);
    }
  }, [initialTopic]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your name or authorised representative.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please provide a valid email address.');
      return;
    }
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    if (!summary.trim()) {
      setErrorMsg('Please provide a brief outline of your mandate or inquiry.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setPhone('');
    setSummary('');
    setErrorMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B192C]/55 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#FAF9F6] border-l border-[#E5E1D8] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E5E1D8] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-[#92400E]">
              Consultation Desk
            </p>
            <h2 id="consult-drawer-title" className="font-serif text-xl font-semibold text-[#0B192C]">
              Engage Flying Jurist
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consultation panel"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#334155] hover:bg-[#F2EFE9] hover:text-[#0B192C] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submitted ? (
            <div className="p-6 bg-[#F2EFE9] border border-[#E5E1D8] rounded-lg space-y-4">
              <div className="flex items-center gap-2.5 text-[#14532D] font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <span>Consultation Brief Received</span>
              </div>
              <p className="text-sm text-[#334155] leading-relaxed">
                Thank you, <strong className="font-semibold">{name}</strong>. Your inquiry regarding{' '}
                <strong className="font-semibold">{topic}</strong> has been prepared for our
                Johannesburg practice desk ({CONTACT_DETAILS.generalEmail}).
              </p>
              <div className="pt-3 border-t border-[#E5E1D8] text-xs text-[#475569] space-y-1">
                <p>Response Window: {CONTACT_DETAILS.hours}</p>
                <p>Confirmation Email: {email}</p>
              </div>
              <div className="pt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold bg-[#0B192C] text-white rounded-md hover:bg-[#13263E] transition-colors cursor-pointer"
                >
                  New Inquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-[#334155] hover:text-[#0B192C] cursor-pointer"
                >
                  Return to Site
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#334155] leading-relaxed">
                Connect directly with our legal consultancy, fleet brokerage, or pilot training
                coordinators in Johannesburg.
              </p>

              <div>
                <label htmlFor="consult-topic" className="block text-xs font-medium text-[#0B192C] mb-1.5">
                  Practice Area or Matter
                </label>
                <select
                  id="consult-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                >
                  {!PRACTICE_TOPICS.includes(topic) && (
                    <option value={topic}>{topic}</option>
                  )}
                  {PRACTICE_TOPICS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="consult-name" className="block text-xs font-medium text-[#0B192C] mb-1.5">
                  Full Name & Organisation *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Capt. Lerato Molefe · Charter Ops"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-email" className="block text-xs font-medium text-[#0B192C] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.co.za"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
                <div>
                  <label htmlFor="consult-phone" className="block text-xs font-medium text-[#0B192C] mb-1.5">
                    Telephone (Optional)
                  </label>
                  <input
                    id="consult-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+27 11 000 0000"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="consult-summary" className="block text-xs font-medium text-[#0B192C] mb-1.5">
                  Brief Summary of Mandate *
                </label>
                <textarea
                  id="consult-summary"
                  rows={4}
                  required
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Outline your regulatory question, aircraft type, lease timeline, or training objective..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D1C7] rounded-md text-[#0B192C] focus:outline-none focus:border-[#0B192C]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#991B1B]">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-5 text-sm font-semibold bg-[#0B192C] hover:bg-[#13263E] text-white rounded-md transition-colors cursor-pointer"
              >
                Send Consultation Request
              </button>

              <p className="text-xs text-[#475569] pt-2">
                Direct correspondence: <span className="font-mono">{CONTACT_DETAILS.generalEmail}</span> ·{' '}
                {CONTACT_DETAILS.hours}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
