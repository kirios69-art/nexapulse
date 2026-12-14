import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_INFO, SERVICES } from '../data/nexapulseContent';

interface ContactSectionProps {
  selectedService: string;
  onClearSelectedService: () => void;
}

interface FormState {
  nome: string;
  email: string;
  telefono: string;
  servizio: string;
  messaggio: string;
}

interface FormErrors {
  nome?: string;
  email?: string;
  telefono?: string;
  messaggio?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s().-]{6,20}$/;

export function ContactSection({
  selectedService,
  onClearSelectedService,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    nome: '',
    email: '',
    telefono: '',
    servizio: selectedService || '',
    messaggio: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, servizio: selectedService }));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.nome.trim() || form.nome.trim().length < 2) {
      nextErrors.nome = 'Inserisci il tuo nome e cognome.';
    }

    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Inserisci un indirizzo email valido.';
    }

    if (!form.telefono.trim() || !PHONE_REGEX.test(form.telefono.trim())) {
      nextErrors.telefono = 'Inserisci un numero di telefono valido.';
    }

    if (!form.messaggio.trim() || form.messaggio.trim().length < 10) {
      nextErrors.messaggio =
        'Descrivi brevemente il tuo progetto o obiettivo (almeno 10 caratteri).';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerMessage('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: form.nome.trim(),
          email: form.email.trim(),
          telefono: form.telefono.trim(),
          servizio: form.servizio || 'Consulenza Strategica Generale',
          messaggio: form.messaggio.trim(),
          source: 'nexapulse.it',
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            'Si è verificato un problema temporaneo nell’invio. Puoi scrivere direttamente a andrea@nexapulse.it.'
        );
      }

      setStatus('success');
      setServerMessage(
        data?.message ||
          'Richiesta ricevuta correttamente. Ti ricontatterò entro 24 ore lavorative.'
      );
      setForm({
        nome: '',
        email: '',
        telefono: '',
        servizio: '',
        messaggio: '',
      });
      onClearSelectedService();
    } catch (err) {
      setStatus('error');
      setServerMessage(
        err instanceof Error
          ? err.message
          : 'Impossibile completare l’invio al momento. Scrivi a andrea@nexapulse.it o chiama il +39 392 352 1136.'
      );
    }
  };

  return (
    <section
      id="contatti"
      className="bg-[#F9FAFB] py-20 sm:py-24 dark:bg-[#0F141E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
              Contatti
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Parliamo del tuo progetto
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#B5BDCB]">
              Raccontami i tuoi obiettivi di crescita digitale. Valuteremo
              insieme priorità, canali adatti e prossimi passi concreti in una
              prima call conoscitiva.
            </p>

            <div className="mt-10 space-y-6 border-t border-[#D1D5DB] pt-8 dark:border-[#232B3B]">
              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14213D] dark:text-[#93C5FD]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                    Email diretta
                  </p>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="mt-0.5 inline-block font-display text-sm font-semibold text-[#111111] hover:underline dark:text-white"
                  >
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14213D] dark:text-[#93C5FD]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                    Telefono &amp; WhatsApp
                  </p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="mt-0.5 inline-block font-mono text-sm font-semibold text-[#111111] tabular-nums hover:underline dark:text-white"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#14213D] dark:text-[#93C5FD]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                    Studio
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#111111] dark:text-white">
                    {BRAND_INFO.addressLine1}
                    <br />
                    {BRAND_INFO.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Backend-Ready Lead Capture Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#D1D5DB] bg-white p-7 sm:p-10 dark:border-[#262E3D] dark:bg-[#111622]"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Nome */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-nome"
                    className="block text-sm font-semibold text-[#111111] dark:text-white"
                  >
                    Nome <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-nome"
                    name="nome"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.nome}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, nome: e.target.value }));
                      if (errors.nome) {
                        setErrors((prev) => ({ ...prev, nome: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.nome)}
                    aria-describedby={errors.nome ? 'error-nome' : undefined}
                    placeholder="Es. Marco Rossi — Azienda o Studio"
                    className="mt-2 block w-full rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:border-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#14213D]/15 dark:border-[#2A3446] dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-[#6B7280] dark:focus:border-[#93C5FD] dark:focus:ring-[#93C5FD]/20"
                  />
                  {errors.nome && (
                    <p
                      id="error-nome"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.nome}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#111111] dark:text-white"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="nome@azienda.it"
                    className="mt-2 block w-full rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:border-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#14213D]/15 dark:border-[#2A3446] dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-[#6B7280] dark:focus:border-[#93C5FD] dark:focus:ring-[#93C5FD]/20"
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                {/* Telefono */}
                <div>
                  <label
                    htmlFor="contact-telefono"
                    className="block text-sm font-semibold text-[#111111] dark:text-white"
                  >
                    Telefono <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-telefono"
                    name="telefono"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.telefono}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, telefono: e.target.value }));
                      if (errors.telefono) {
                        setErrors((prev) => ({ ...prev, telefono: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.telefono)}
                    aria-describedby={errors.telefono ? 'error-telefono' : undefined}
                    placeholder="+39 333 000 0000"
                    className="mt-2 block w-full rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:border-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#14213D]/15 dark:border-[#2A3446] dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-[#6B7280] dark:focus:border-[#93C5FD] dark:focus:ring-[#93C5FD]/20"
                  />
                  {errors.telefono && (
                    <p
                      id="error-telefono"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.telefono}</span>
                    </p>
                  )}
                </div>

                {/* Area di interesse (opzionale, precompilata dai servizi) */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-servizio"
                    className="block text-sm font-semibold text-[#111111] dark:text-white"
                  >
                    Ambito principale (opzionale)
                  </label>
                  <select
                    id="contact-servizio"
                    name="servizio"
                    value={form.servizio}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, servizio: e.target.value }))
                    }
                    className="mt-2 block w-full rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111111] focus:border-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#14213D]/15 dark:border-[#2A3446] dark:bg-[#0B0E14] dark:text-white dark:focus:border-[#93C5FD] dark:focus:ring-[#93C5FD]/20"
                  >
                    <option value="">Seleziona un servizio o consulenza generale</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Messaggio */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contact-messaggio"
                    className="block text-sm font-semibold text-[#111111] dark:text-white"
                  >
                    Messaggio <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-messaggio"
                    name="messaggio"
                    rows={4}
                    required
                    value={form.messaggio}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, messaggio: e.target.value }));
                      if (errors.messaggio) {
                        setErrors((prev) => ({ ...prev, messaggio: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.messaggio)}
                    aria-describedby={errors.messaggio ? 'error-messaggio' : undefined}
                    placeholder="Descrivi brevemente la tua attività, i canali attivi e gli obiettivi che vuoi raggiungere."
                    className="mt-2 block w-full resize-y rounded-md border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:border-[#14213D] focus:outline-none focus:ring-2 focus:ring-[#14213D]/15 dark:border-[#2A3446] dark:bg-[#0B0E14] dark:text-white dark:placeholder:text-[#6B7280] dark:focus:border-[#93C5FD] dark:focus:ring-[#93C5FD]/20"
                  />
                  {errors.messaggio && (
                    <p
                      id="error-messaggio"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.messaggio}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Status Feedback Banner (Explicit icon + text, never hue-only) */}
              {status === 'success' && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-md border border-emerald-700/25 bg-emerald-50 p-4 text-sm text-emerald-900 dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Richiesta inviata</p>
                    <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">
                      {serverMessage}
                    </p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-md border border-red-700/25 bg-red-50 p-4 text-sm text-red-900 dark:border-red-500/30 dark:bg-red-950/50 dark:text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-700 dark:text-red-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold">Invio non completato</p>
                    <p className="mt-0.5 text-xs leading-relaxed sm:text-sm">
                      {serverMessage}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#D1D5DB]/70 pt-6 sm:flex-row sm:items-center dark:border-[#232B3B]">
                <p className="text-xs leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">
                  I dati inviati vengono utilizzati esclusivamente per rispondere
                  alla richiesta di consulenza.
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#14213D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E325C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-white dark:text-[#111111] dark:hover:bg-[#E5E7EB] dark:focus-visible:outline-white"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting'
                      ? 'Invio in corso...'
                      : 'Prenota una consulenza'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
