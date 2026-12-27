import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import type { ContactMessage, SchoolSettings } from '../types/school';
import {
  createMessageRecord,
  validateContactForm,
  type ContactFormInput,
} from '../utils/schoolLogic';

interface ContactSectionProps {
  settings: SchoolSettings;
  onSubmitMessage: (message: ContactMessage) => void;
}

const INITIAL_FORM: ContactFormInput = {
  name: '',
  email: '',
  phone: '',
  topic: 'Informasi Umum',
  message: '',
};

export function ContactSection({ settings, onSubmitMessage }: ContactSectionProps) {
  const [form, setForm] = useState<ContactFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    onSubmitMessage(
      createMessageRecord(
        form,
        `msg-${Date.now()}`,
        new Date().toISOString().slice(0, 10)
      )
    );
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(true);
  };

  return (
    <section
      id="kontak"
      aria-labelledby="heading-kontak"
      className="py-16 sm:py-20 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* School contact details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#1557B0] tracking-wide mb-1.5">
                Hubungi Kami
              </p>
              <h2
                id="heading-kontak"
                className="text-2xl sm:text-3xl font-bold text-[#0A2E6E] tracking-tight"
              >
                Kontak & Layanan Sekolah
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                Tim tata usaha dan humas kami siap membantu informasi akademik, kunjungan sekolah, maupun panduan PPDB.
              </p>
            </div>

            <dl className="space-y-5 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Alamat Sekolah</dt>
                  <dd className="text-sm text-slate-800 mt-0.5 leading-relaxed">
                    {settings.address}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Telepon & WhatsApp</dt>
                  <dd className="text-sm text-slate-800 mt-0.5 font-mono tabular-nums">
                    {settings.phone} · WA {settings.whatsapp}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Email Resmi</dt>
                  <dd className="text-sm text-slate-800 mt-0.5">{settings.email}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#1557B0] shrink-0 mt-0.5" />
                <div>
                  <dt className="text-xs font-semibold text-slate-500">Jam Layanan</dt>
                  <dd className="text-sm text-slate-800 mt-0.5">{settings.hours}</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Validated message form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F1F6FC] rounded-xl border border-slate-200 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#0A2E6E]">Kirim Pesan</h3>
              <p className="text-sm text-slate-600 mt-1">
                Pesan Anda akan tercatat langsung pada kotak masuk Menu Pengaturan.
              </p>

              {submitted && (
                <div className="mt-5 rounded-lg bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Terima kasih, pesan Anda telah terkirim.</p>
                    <p className="mt-0.5 text-emerald-800">
                      Tim sekolah akan menanggapi melalui email atau nomor yang Anda cantumkan.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Nama Lengkap
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, name: e.target.value }));
                        setSubmitted(false);
                      }}
                      placeholder="Nama Anda"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white ${
                        errors.name ? 'border-red-500' : 'border-slate-300 focus:border-[#1557B0]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Alamat Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        setSubmitted(false);
                      }}
                      placeholder="nama@email.com"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#1557B0]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      No. Telepon / WhatsApp (Opsional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="081234567890"
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#1557B0]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Topik Pertanyaan
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          topic: e.target.value as ContactFormInput['topic'],
                        }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#1557B0]"
                    >
                      <option value="Informasi Umum">Informasi Umum</option>
                      <option value="PPDB">PPDB</option>
                      <option value="Kunjungan Sekolah">Kunjungan Sekolah</option>
                      <option value="Kerja Sama">Kerja Sama</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Isi Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      setSubmitted(false);
                    }}
                    placeholder="Tuliskan pertanyaan atau keperluan Anda..."
                    className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white ${
                      errors.message ? 'border-red-500' : 'border-slate-300 focus:border-[#1557B0]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-[#1557B0] hover:bg-[#0F3F94] text-white text-sm font-semibold transition-colors"
                  >
                    Kirim Pesan
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
