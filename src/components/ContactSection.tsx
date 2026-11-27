import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { FALLBACK_FACILITY_URL, STITCH_FACILITY_URL } from '../data/warehouseData';
import type { CalculatorQuotePayload } from './CbmCalculatorSection';

interface ContactSectionProps {
  prefilledQuote: CalculatorQuotePayload | null;
  inquiryMode: 'quote' | 'tour';
  onModeChange: (mode: 'quote' | 'tour') => void;
}

interface FormErrors {
  companyName?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
}

export function ContactSection({
  prefilledQuote,
  inquiryMode,
  onModeChange,
}: ContactSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [storageType, setStorageType] = useState<'m² (floor space)' | 'CBM (volume)'>(
    'm² (floor space)'
  );
  const [cargoVolume, setCargoVolume] = useState('');
  const [tourDate, setTourDate] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [facilitySrc, setFacilitySrc] = useState(STITCH_FACILITY_URL);

  useEffect(() => {
    if (!prefilledQuote) return;
    setStorageType('CBM (volume)');
    setCargoVolume(`${prefilledQuote.cbm.toFixed(2)} CBM`);
    const unitLabel = prefilledQuote.durationUnit === 'm' ? 'months' : 'days';
    setMessage(
      `Estimator summary: ${prefilledQuote.dimensionsText}, ${prefilledQuote.duration} ${unitLabel}, ${prefilledQuote.handlingLabel}. Indicative rate: ${prefilledQuote.monthlyCostVnd.toLocaleString('en-US')} VND/month.`
    );
    setSubmittedRef(null);
  }, [prefilledQuote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!companyName.trim()) next.companyName = 'Please enter your company name.';
    if (!contactPerson.trim()) next.contactPerson = 'Please enter a contact name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/[^\d+]/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subjectPrefix =
      inquiryMode === 'tour' ? 'Warehouse tour request from ' : 'Quote request from ';
    const lines = [
      `Request Type: ${inquiryMode === 'tour' ? 'Book a Warehouse Tour' : 'Formal Storage Quote'}`,
      `Company Name: ${companyName.trim()}`,
      `Contact Person: ${contactPerson.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Storage Type: ${storageType}`,
      `Estimated Cargo Volume: ${cargoVolume.trim() || 'Not specified'}`,
      ...(inquiryMode === 'tour' && tourDate ? [`Preferred Tour Date: ${tourDate}`] : []),
      `Message: ${message.trim() || 'N/A'}`,
    ];
    return `mailto:wabs.warehouse@gmail.com?subject=${encodeURIComponent(
      subjectPrefix + companyName.trim()
    )}&body=${lines.map(encodeURIComponent).join('%0A')}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const code = `WABS-${String(Math.floor(100000 + Math.random() * 900000))}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setCompanyName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setCargoVolume('');
    setTourDate('');
    setMessage('');
  };

  return (
    <section className="w-full bg-warm-cream py-20" id="contact">
      <div className="max-w-7xl mx-auto px-5">
        <span className="inline-block text-[12px] leading-[16px] font-bold uppercase tracking-[0.08em] text-secondary mb-2">
          Contact
        </span>
        <h2 className="font-display text-[28px] leading-[32px] lg:text-[40px] lg:leading-[46px] font-bold tracking-[-0.02em] text-primary mb-3">
          Get your quote or book a tour
        </h2>
        <p className="text-[16px] leading-[26px] text-on-surface-variant max-w-2xl mb-10">
          Tell us about your cargo and we will reply with a formal quote.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Quote / Tour Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 bg-surface-container-lowest rounded-2xl p-7 shadow-sm border border-border-line/50 space-y-4"
          >
            {/* Segmented Mode Selector */}
            <div
              className="inline-flex p-1 rounded-xl bg-surface-container-low border border-border-line"
              role="tablist"
              aria-label="Inquiry type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'quote'}
                onClick={() => {
                  onModeChange('quote');
                  setSubmittedRef(null);
                }}
                className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  inquiryMode === 'quote'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                Request Storage Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inquiryMode === 'tour'}
                onClick={() => {
                  onModeChange('tour');
                  setSubmittedRef(null);
                }}
                className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  inquiryMode === 'tour'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                Book a Warehouse Tour
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c1"
                >
                  Company Name
                </label>
                <input
                  id="c1"
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => {
                    setCompanyName(e.target.value);
                    if (errors.companyName) setErrors((p) => ({ ...p, companyName: undefined }));
                  }}
                  placeholder="e.g. Central Foods JSC"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
                {errors.companyName && (
                  <p className="mt-1 text-[12px] font-medium text-status-alert-text">
                    {errors.companyName}
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c2"
                >
                  Contact Person
                </label>
                <input
                  id="c2"
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => {
                    setContactPerson(e.target.value);
                    if (errors.contactPerson)
                      setErrors((p) => ({ ...p, contactPerson: undefined }));
                  }}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
                {errors.contactPerson && (
                  <p className="mt-1 text-[12px] font-medium text-status-alert-text">
                    {errors.contactPerson}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c3"
                >
                  Email
                </label>
                <input
                  id="c3"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
                {errors.email && (
                  <p className="mt-1 text-[12px] font-medium text-status-alert-text">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c4"
                >
                  Phone
                </label>
                <input
                  id="c4"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  placeholder="0905 000 000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
                {errors.phone && (
                  <p className="mt-1 text-[12px] font-medium text-status-alert-text">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c5"
                >
                  Storage Type
                </label>
                <select
                  id="c5"
                  value={storageType}
                  onChange={(e) =>
                    setStorageType(e.target.value as 'm² (floor space)' | 'CBM (volume)')
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container cursor-pointer"
                >
                  <option value="m² (floor space)">m² (floor space)</option>
                  <option value="CBM (volume)">CBM (volume)</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c6"
                >
                  Estimated Cargo Volume
                </label>
                <input
                  id="c6"
                  type="text"
                  value={cargoVolume}
                  onChange={(e) => setCargoVolume(e.target.value)}
                  placeholder="e.g. 120 CBM or 200 m²"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>
            </div>

            {inquiryMode === 'tour' && (
              <div>
                <label
                  className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                  htmlFor="c-tour-date"
                >
                  Preferred Tour Date (Hoa Khanh IZ)
                </label>
                <input
                  id="c-tour-date"
                  type="date"
                  value={tourDate}
                  onChange={(e) => setTourDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
                />
              </div>
            )}

            <div>
              <label
                className="block text-[13px] leading-[18px] font-semibold text-primary mb-1.5"
                htmlFor="c7"
              >
                Custom Message
              </label>
              <textarea
                id="c7"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about cargo type, pallet specs, inbound schedule, or VAS needs..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-on-surface text-[15px] border border-border-line/60 focus:outline-none focus:ring-2 focus:ring-secondary-container"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-[15px] leading-[20px] font-bold shadow-sm hover:bg-secondary-fixed-dim hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                {inquiryMode === 'tour' ? 'Schedule Warehouse Tour' : 'Send Quote Request'}
              </button>

              {submittedRef && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-[13px] font-semibold text-primary hover:bg-ice-blue transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              )}
            </div>

            {submittedRef && (
              <div
                className="rounded-xl bg-status-ok-bg text-status-ok-text p-4 text-[13px] leading-[20px] space-y-2 border border-status-ok-text/15"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Request recorded ({submittedRef}) for {companyName}
                  </span>
                </div>
                <p>
                  Our Da Nang operations desk will contact {contactPerson} at{' '}
                  <span className="font-semibold">{email}</span> shortly. You can also send this
                  summary directly via email:{' '}
                  <a
                    href={buildMailtoHref()}
                    className="underline font-bold hover:text-primary"
                  >
                    Open in email app (wabs.warehouse@gmail.com)
                  </a>
                  .
                </p>
              </div>
            )}
          </form>

          {/* Right Column: Contact Info + Location Photo */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-surface-container-lowest rounded-2xl p-7 shadow-sm border border-border-line/50 space-y-3">
              <h3 className="font-display text-[18px] leading-[26px] font-semibold text-primary">
                Contact Information
              </h3>
              <p className="text-[15px] leading-[23px] text-on-surface-variant flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-primary">Warehouse Address:</strong> Hoa Khanh Industrial
                  Zone, Lien Chieu District, Da Nang City, Vietnam.
                </span>
              </p>
              <p className="text-[15px] leading-[23px] text-on-surface-variant flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-primary">Hotline / Zalo OA:</strong>{' '}
                  <a className="text-secondary font-bold hover:underline" href="tel:+84969361232">
                    096 936 12 32
                  </a>
                </span>
              </p>
              <p className="text-[15px] leading-[23px] text-on-surface-variant flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
                <span>
                  <strong className="text-primary">Email:</strong>{' '}
                  <a
                    className="text-secondary font-bold hover:underline"
                    href="mailto:wabs.warehouse@gmail.com"
                  >
                    wabs.warehouse@gmail.com
                  </a>
                </span>
              </p>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-border-line/50 space-y-3">
              <div className="w-full h-64 rounded-xl overflow-hidden bg-ice-blue">
                <img
                  src={facilitySrc}
                  alt="Hoa Khanh Industrial Zone Warehouse Location in Lien Chieu, Da Nang"
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (facilitySrc !== FALLBACK_FACILITY_URL) {
                      setFacilitySrc(FALLBACK_FACILITY_URL);
                    }
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-[13px] leading-[18px] font-semibold text-on-surface-variant">
                Hoa Khanh Industrial Zone, with direct access to Tien Sa Port and National Highway
                1A.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=34MW%2B72+Li%C3%AAn+Chi%E1%BB%83u%2C+%C4%90%C3%A0+N%E1%BA%B5ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-secondary-container text-on-secondary-fixed text-[13px] leading-[18px] font-bold shadow-sm hover:bg-secondary-fixed-dim hover:shadow-md transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Open in Google Maps
                </a>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=34MW%2B72+Li%C3%AAn+Chi%E1%BB%83u%2C+%C4%90%C3%A0+N%E1%BA%B5ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-ice-blue text-primary text-[13px] leading-[18px] font-bold shadow-sm hover:bg-primary hover:text-on-primary transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  Get directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
