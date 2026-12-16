/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, CheckCircle2 } from 'lucide-react';

/**
 * =====================================================================
 * APK FILE LOCATION (Yahan apni APK file add karein):
 *   Folder : public/apk/
 *   File   : public/apk/the-stock-solutions.apk
 *
 * Agar aapki APK file ka naam alag hai (e.g. "my-app.apk"), toh bas
 * neeche APP_DOWNLOAD_FILENAME update kar dein.
 *
 * Ya agar direct external URL / Play Store link lagana ho, toh
 * APP_DOWNLOAD_URL ko us link se replace kar dein.
 * =====================================================================
 */
export const APP_DOWNLOAD_FILENAME = 'the-stock-solutions.apk';
export const APP_DOWNLOAD_URL = `/apk/${APP_DOWNLOAD_FILENAME}`;

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function DownloadAppSection() {
  const [downloadStarted, setDownloadStarted] = useState<boolean>(false);
  const prefersReducedMotion = useReducedMotion();

  const isApkFile = /\.apk(\?.*)?$/i.test(APP_DOWNLOAD_URL);
  const isExternalLink = /^https?:\/\//i.test(APP_DOWNLOAD_URL);

  const handleDownloadClick = () => {
    setDownloadStarted(true);
  };

  return (
    <section
      id="download-app"
      className="relative py-10 md:py-12 border-b border-slate-700/60 bg-[#1B2430] overflow-hidden"
    >
      {/* Subtle emerald ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[660px] h-[280px] rounded-full bg-emerald-400/[0.09] blur-[130px]"
      />

      <div className="max-w-[1100px] mx-auto px-6">
        {/* Slow Cinematic Zoom-In Reveal (distinct from Hero's fast horizontal slide) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.93 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          className="text-center"
        >
          <div className="text-xs md:text-sm font-semibold text-emerald-400 mb-2">
            All-In-One Trading App · Instant Direct APK Download
          </div>

          <h2
            className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Download The Stock Solutions Now
          </h2>

          <p className="text-sm md:text-base text-slate-300 mt-3 max-w-xl mx-auto leading-relaxed">
            Access live NSE, BSE, and MCX charts, one-tap order execution, and 24/7 instant bank
            withdrawals directly from one unified trading app.
          </p>

          {/* Sleek Wide Showcase Bar on Balanced Slate */}
          <div className="relative mt-6 rounded-2xl bg-[#222D3D] border border-slate-600/50 px-6 py-7 md:px-10 md:py-8 overflow-hidden shadow-xl shadow-slate-950/25">
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[2px] w-1/3 bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
                animate={{ x: ['-100%', '400%'] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'linear', repeatDelay: 1.8 }}
              />
            )}

            <div className="flex flex-col items-center justify-center gap-5">
              {/* Gentle Slow Levitating Float on the Primary Download CTA */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.a
                  href={APP_DOWNLOAD_URL}
                  download={isApkFile ? APP_DOWNLOAD_FILENAME : undefined}
                  target={isExternalLink && !isApkFile ? '_blank' : undefined}
                  rel={isExternalLink && !isApkFile ? 'noopener noreferrer' : undefined}
                  onClick={handleDownloadClick}
                  aria-label="Get The Stock Solutions App on Google Play"
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="group inline-flex items-center justify-center gap-4 px-7 py-3.5 rounded-2xl bg-[#0B0F14] hover:bg-[#111822] border border-slate-500/70 hover:border-emerald-400/75 text-white shadow-xl shadow-slate-950/60 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {/* Official 4-Color Google Play Store Icon */}
                  <svg
                    viewBox="0 0 40 40"
                    className="w-9 h-9 shrink-0"
                    aria-hidden="true"
                  >
                    <defs>
                      <clipPath id="google-play-badge-clip">
                        <path d="M 5 6.0 Q 5 2.4 8.1 4.1 L 32.2 17.6 C 35.2 19.3 35.2 20.7 32.2 22.4 L 8.1 35.9 Q 5 37.6 5 34.0 Z" />
                      </clipPath>
                    </defs>
                    <g clipPath="url(#google-play-badge-clip)">
                      {/* Green top facet */}
                      <path d="M 4 1 L 27.4 14.9 L 22 20.3 L 4 2.3 Z" fill="#34A853" />
                      {/* Red bottom facet */}
                      <path d="M 4 39 L 22 19.7 L 27.4 25.1 L 4 37.7 Z" fill="#EA4335" />
                      {/* Yellow right facet */}
                      <path d="M 26.8 14.6 L 37 20 L 26.8 25.4 L 21.5 20 Z" fill="#FBBC04" />
                      {/* Blue left facet */}
                      <path d="M 3 1 L 22.3 20 L 3 39 Z" fill="#4285F4" />
                    </g>
                  </svg>

                  {/* Authentic Google Play Store Badge Typography */}
                  <div className="flex flex-col items-start text-left pr-1">
                    <span className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.14em] text-slate-300 leading-none mb-1">
                      GET IT ON
                    </span>
                    <span
                      className="text-xl md:text-2xl font-semibold text-white tracking-tight leading-none"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Google Play
                    </span>
                  </div>

                  {/* Subtle Direct Download Indicator */}
                  <span className="ml-1 flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors shrink-0">
                    <Download className="w-4 h-4" />
                  </span>
                </motion.a>
              </motion.div>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-300">
                <span>Direct Android APK Install</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span>All-In-One Multi-Asset Terminal</span>
                <span aria-hidden="true" className="text-slate-500">
                  ·
                </span>
                <span>₹0 Account Charges</span>
              </div>

              {downloadStarted && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  className="mt-1 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Downloading <strong className="font-mono text-white">{APP_DOWNLOAD_FILENAME}</strong>
                    … Check your browser downloads to install.
                  </span>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
