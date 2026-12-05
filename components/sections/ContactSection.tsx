"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, Send, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import RevealOnScroll from "../animations/RevealOnScroll";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  const emailAddress = "syhrulr11@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    const subjectText = formState.subject
      ? formState.subject
      : `Pesan Portofolio dari ${formState.name}`;
    const bodyText = `Nama: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`;
    const url = `mailto:${emailAddress}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    setMailtoHref(url);
    window.location.href = url;
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#0B0C10] text-[#F4F4F5]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <RevealOnScroll direction="up">
          <div className="space-y-2 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#D89A5B]">
              06 · Kontak
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Mari Terhubung
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Terbuka untuk peluang pengembangan sistem bisnis, posisi web
              developer full-stack, maupun kolaborasi proyek digital.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Saluran Langsung */}
          <div className="lg:col-span-5 space-y-5">
            <div className="surface-card p-6 space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#D89A5B] block">
                Email Langsung
              </span>
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0B0C10] p-3">
                <a
                  href={`mailto:${emailAddress}`}
                  className="flex items-center gap-2.5 truncate text-sm text-zinc-200 hover:text-[#D89A5B] transition-colors font-mono"
                >
                  <Mail className="h-4 w-4 text-[#D89A5B] shrink-0" />
                  <span className="truncate">{emailAddress}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#121318] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Salin alamat email"
                  title="Salin alamat email"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#7CE0D3]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
              {copied && (
                <div className="text-xs text-[#7CE0D3] font-mono">
                  Alamat email berhasil disalin.
                </div>
              )}
            </div>

            <div className="surface-card p-6 space-y-3">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
                Tautan &amp; Profil
              </span>

              <div className="space-y-2.5 text-sm">
                <a
                  href="https://github.com/Syarool"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0C10] p-3 text-zinc-200 hover:border-[#D89A5B]/50 hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="h-4 w-4 text-[#D89A5B]" />
                    <span className="font-mono text-xs">github.com/Syarool</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>

                <a
                  href="https://kawanapex.site"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0C10] p-3 text-zinc-200 hover:border-[#7CE0D3]/50 hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="h-2 w-2 rounded-full bg-[#7CE0D3] ml-1" />
                    <span className="font-mono text-xs">
                      kawanapex.site (Sistem Rekrutmen Live)
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#0B0C10] p-3 text-zinc-400">
                  <LinkedinIcon className="h-4 w-4 text-[#7CE0D3] shrink-0" />
                  <div className="text-xs">
                    <span className="text-zinc-200 block">
                      LinkedIn · Syahrul Ramadhana
                    </span>
                    <span className="text-zinc-500">
                      Tersedia melalui permintaan email
                    </span>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/sy.ramadhana"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#0B0C10] p-3 text-zinc-200 hover:border-[#D89A5B]/50 hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <InstagramIcon className="h-4 w-4 text-[#D89A5B] shrink-0" />
                    <span className="font-mono text-xs">
                      instagram.com/sy.ramadhana
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Form Kirim Pesan */}
          <div className="lg:col-span-7">
            <div className="surface-card p-6 sm:p-8">
              <div className="mb-5 pb-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-sm font-semibold text-white">
                  Kirim Pesan
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  Membuka aplikasi email
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-zinc-300 block"
                    >
                      Nama *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Nama Anda"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#D89A5B] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-zinc-300 block"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="nama@email.com"
                      className="w-full rounded-xl border border-white/10 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#D89A5B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="text-xs font-medium text-zinc-300 block"
                  >
                    Subjek
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Undangan Wawancara / Kolaborasi Proyek"
                    className="w-full rounded-xl border border-white/10 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#D89A5B] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-zinc-300 block"
                  >
                    Pesan *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tulis pesan Anda di sini..."
                    className="w-full rounded-xl border border-white/10 bg-[#0B0C10] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-[#D89A5B] focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D89A5B] px-5 py-2.5 text-sm font-semibold text-[#0B0C10] hover:bg-[#E5AA6D] transition-colors w-full sm:w-auto cursor-pointer"
                  >
                    <span>Kirim Pesan</span>
                    <Send className="h-4 w-4" />
                  </button>

                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="text-xs font-mono text-[#7CE0D3] underline hover:text-white"
                    >
                      Klik di sini jika aplikasi email tidak terbuka otomatis
                    </a>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
