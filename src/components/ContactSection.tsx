import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface SubmitSuccessState {
  referenceId: string;
  deliveredVia: 'email' | 'server_archive';
  fallbackMailto: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (name.length > 120) {
    errors.fullName = 'Full name must be under 120 characters.';
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (subject.length < 2) {
    errors.subject = 'Please enter a subject for your enquiry.';
  } else if (subject.length > 180) {
    errors.subject = 'Subject must be under 180 characters.';
  }

  if (message.length < 10) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  } else if (message.length > 4000) {
    errors.message = 'Message must be under 4,000 characters.';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<SubmitSuccessState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          website: values.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            referenceId?: string;
            deliveredVia?: 'email' | 'server_archive';
            error?: string;
            fieldErrors?: FormErrors;
          }
        | null;

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Unable to send your enquiry right now. Please try again or email Cheryl directly.'
        );
        return;
      }

      const mailtoParams = new URLSearchParams({
        subject: values.subject.trim(),
        body: `${values.message.trim()}\n\n— ${values.fullName.trim()} (${values.email.trim()})`,
      });

      setSubmitSuccess({
        referenceId: data.referenceId || 'REC',
        deliveredVia: data.deliveredVia === 'email' ? 'email' : 'server_archive',
        fallbackMailto: `mailto:${PROFILE.email}?${mailtoParams.toString()}`,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setSubmitError(
        'Could not reach the server to submit your message. Please check your connection or email cherylokpuruka@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#080808] text-[#F7F5F0] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16 items-start">
          {/* Left Column: Statement & Interactive Contact Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-[#929292]">
              07 · Direct Correspondence
            </p>

            <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]">
              Let&apos;s start a conversation.
            </h2>

            <p className="mt-6 max-w-md font-editorial text-xl sm:text-2xl leading-[1.55] text-[#C7C7C7]">
              For professional enquiries, opportunities and meaningful connections, feel free to get in touch.
            </p>

            {/* Interactive Contact Details */}
            <div className="mt-12 divide-y divide-[#FFFFFF]/12 border-y border-[#FFFFFF]/12">
              {/* Email */}
              <div className="py-6">
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#929292]">
                  Email
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-[#FFFFFF] transition-colors hover:text-[#C7C7C7] break-all"
                  >
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 border border-[#FFFFFF]/18 px-3 text-[10px] tracking-[0.2em] uppercase text-[#C7C7C7] transition-colors hover:border-[#FFFFFF]/45 hover:text-[#FFFFFF] cursor-pointer whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="py-6">
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#929292]">
                  Phone
                </p>
                <a
                  href={PROFILE.phoneHref}
                  className="group mt-2.5 inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-[#FFFFFF] transition-colors hover:text-[#C7C7C7] tabular-nums"
                >
                  <span>{PROFILE.phoneDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
              </div>

              {/* LinkedIn */}
              <div className="py-6">
                <p className="font-sans text-[10px] tracking-[0.28em] uppercase text-[#929292]">
                  LinkedIn
                </p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2.5 inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-[#FFFFFF] transition-colors hover:text-[#C7C7C7]"
                >
                  <span>Cheryl Okpuruka</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>
                <p className="mt-1 font-sans text-xs text-[#929292] break-all">
                  {PROFILE.linkedinLabel}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Refined Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="border border-[#FFFFFF]/14 bg-[#111111] p-7 sm:p-10 lg:p-12">
              <div className="flex items-baseline justify-between border-b border-[#FFFFFF]/12 pb-6">
                <h3 className="font-display text-2xl sm:text-3xl text-[#FFFFFF]">
                  Send an Enquiry
                </h3>
                <span className="font-sans text-[10px] tracking-[0.24em] uppercase text-[#929292]">
                  All fields required
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block font-sans text-[11px] tracking-[0.22em] uppercase text-[#C7C7C7]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className="mt-2.5 w-full border-b border-[#FFFFFF]/25 bg-transparent py-3 font-sans text-sm sm:text-[15px] text-[#FFFFFF] placeholder:text-[#666666] transition-colors focus:border-[#FFFFFF] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p
                        id="error-fullName"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 font-sans text-xs text-[#E5B4B4]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-[11px] tracking-[0.22em] uppercase text-[#C7C7C7]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="name@organisation.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="mt-2.5 w-full border-b border-[#FFFFFF]/25 bg-transparent py-3 font-sans text-sm sm:text-[15px] text-[#FFFFFF] placeholder:text-[#666666] transition-colors focus:border-[#FFFFFF] focus:outline-none"
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 font-sans text-xs text-[#E5B4B4]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-sans text-[11px] tracking-[0.22em] uppercase text-[#C7C7C7]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="Legal support, research collaboration, or opportunity"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className="mt-2.5 w-full border-b border-[#FFFFFF]/25 bg-transparent py-3 font-sans text-sm sm:text-[15px] text-[#FFFFFF] placeholder:text-[#666666] transition-colors focus:border-[#FFFFFF] focus:outline-none"
                  />
                  {errors.subject && (
                    <p
                      id="error-subject"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 font-sans text-xs text-[#E5B4B4]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[11px] tracking-[0.22em] uppercase text-[#C7C7C7]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Share the details of your enquiry or opportunity..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className="mt-2.5 w-full resize-y border-b border-[#FFFFFF]/25 bg-transparent py-3 font-sans text-sm sm:text-[15px] leading-relaxed text-[#FFFFFF] placeholder:text-[#666666] transition-colors focus:border-[#FFFFFF] focus:outline-none"
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 font-sans text-xs text-[#E5B4B4]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Server Error Banner */}
                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-[#E5B4B4]/40 bg-[#1B1212] p-4 text-sm text-[#F3D2D2]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{submitError}</p>
                  </div>
                )}

                {/* Honest Backend Confirmation Banner */}
                {submitSuccess && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-[#FFFFFF]/25 bg-[#171717] p-5 text-sm text-[#F7F5F0]"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F7F5F0]" />
                      <div className="space-y-2">
                        <p className="font-medium">
                          {submitSuccess.deliveredVia === 'email'
                            ? 'Your message has been delivered to Cheryl Okpuruka.'
                            : 'Your enquiry has been recorded by the portfolio server.'}
                        </p>
                        <p className="text-xs leading-relaxed text-[#C7C7C7]">
                          Reference <span className="tabular-nums text-[#FFFFFF]">{submitSuccess.referenceId}</span>.
                          {submitSuccess.deliveredVia === 'server_archive' &&
                            ' You may also send a direct copy via your email application below.'}
                        </p>
                        {submitSuccess.deliveredVia === 'server_archive' && (
                          <a
                            href={submitSuccess.fallbackMailto}
                            className="mt-1 inline-flex items-center gap-2 border border-[#FFFFFF]/25 px-3.5 py-2 text-[11px] tracking-[0.18em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#F7F5F0] hover:text-[#080808]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Email App</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <MagneticButton
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#F7F5F0] px-8 py-3.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#080808] transition-colors duration-200 hover:bg-[#FFFFFF] disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Send Message</span>
                    )}
                  </MagneticButton>

                  <p className="font-sans text-[11px] text-[#929292]">
                    Direct email:{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#C7C7C7] underline underline-offset-4 hover:text-[#FFFFFF]"
                    >
                      {PROFILE.email}
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
