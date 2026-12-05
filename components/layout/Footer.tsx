"use client";

import React from "react";
import { ArrowUp, ExternalLink, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/ui/BrandIcons";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#08090C] py-12 text-[#F4F4F5]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/[0.06]">
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-white">
              Syahrul Ramadhana
            </h3>
            <p className="text-sm text-zinc-400">
              Developer and IT Enthusiast · Business System Developer (Maganghub)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            <a
              href="https://kawanapex.site"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D89A5B] transition-colors"
            >
              <span>kawanapex.site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/Syarool"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D89A5B] transition-colors"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.instagram.com/sy.ramadhana"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#D89A5B] transition-colors"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>@sy.ramadhana</span>
            </a>
            <a
              href="mailto:syhrulr11@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#D89A5B] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-zinc-300 hover:border-[#D89A5B]/50 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Ke Atas</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <div>© 2026 Syahrul Ramadhana. Seluruh Hak Cipta Dilindungi.</div>
          <div>Dibangun dengan Next.js, TypeScript &amp; Tailwind CSS</div>
        </div>
      </div>
    </footer>
  );
}
