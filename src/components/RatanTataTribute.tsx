/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Flame, ArrowRight, Check } from 'lucide-react';

type TributeTab = 'vision' | 'commitment' | 'legacy';

const COMMITMENT_PILLARS = [
  {
    index: '01.',
    title: 'Zero Entry Barriers for Every Indian',
    detail:
      '₹0 Account Opening and ₹0 lifetime AMC ensure that participating in India’s growth story is never restricted to a privileged few.',
  },
  {
    index: '02.',
    title: 'Zero Commissions on Mutual Funds & IPOs',
    detail:
      'Keep 100% of your long-term wealth creation compounding with direct, zero-commission access to India’s leading enterprises.',
  },
  {
    index: '03.',
    title: 'Honest, Transparent Market Access',
    detail:
      'Flat ₹20 brokerage across Equity, F&O, Commodity, and Currency trades backed by dedicated support across India’s regional languages.',
  },
];

const LEGACY_MILESTONES = [
  {
    year: '1937',
    title: 'Born in Mumbai',
    detail:
      'Raised with quiet discipline, empathy, and a lifelong belief that enterprise must serve society first.',
  },
  {
    year: '1991',
    title: 'Globalizing Indian Enterprise',
    detail:
      'Led Tata Group onto the global stage while upholding uncompromising ethical governance and integrity.',
  },
  {
    year: '2008',
    title: 'Innovation for the Common Citizen',
    detail:
      'Championed affordable innovation, healthcare, cancer care hospitals, education, and compassionate animal welfare.',
  },
  {
    year: '2024',
    title: 'An Eternal Guiding Light',
    detail:
      'His vision of inclusive prosperity continues to inspire every generation of Indian builders and investors.',
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function RatanTataTribute() {
  const [activeTab, setActiveTab] = useState<TributeTab>('vision');
  const [tributeHonoured, setTributeHonoured] = useState<boolean>(false);
  const [tributeCount, setTributeCount] = useState<number>(14820);
  const prefersReducedMotion = useReducedMotion();

  const handlePayTribute = () => {
    if (!tributeHonoured) {
      setTributeHonoured(true);
      setTributeCount((prev) => prev + 1);
    }
  };

  return (
    <section
      id="tribute"
      className="relative py-10 md:py-12 border-b border-slate-700/60 bg-[#1B2430] overflow-hidden"
    >
      {/* Subtle warm champagne & slate atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-amber-200/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-10 w-[420px] h-[320px] rounded-full bg-emerald-400/[0.05] blur-[130px]"
      />

      <div className="max-w-[1280px] mx-auto px-6">
        {/* Slow Reverent Editorial Curtain Reveal */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="relative rounded-3xl bg-gradient-to-b from-[#232F3F] via-[#1E2836] to-[#19222E] border border-amber-200/20 overflow-hidden shadow-2xl shadow-slate-950/30"
        >
          {/* Animated champagne-gold horizon shimmer along the top edge */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-[1.5px] w-1/3 bg-gradient-to-r from-transparent via-amber-200/70 to-transparent"
              animate={{ x: ['-100%', '400%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear', repeatDelay: 2.5 }}
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT COLUMN: Editorial Memorial Portrait & Pedestal */}
            <div className="lg:col-span-5 relative p-7 md:p-10 lg:border-r border-b lg:border-b-0 border-slate-700/60 flex flex-col justify-between bg-[#17202B]/90">
              <div>
                {/* Framed Archival Portrait Sketch — complete uncropped head & shoulders */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="group relative rounded-2xl overflow-hidden border border-amber-200/25 bg-[#121820] p-2 shadow-xl shadow-slate-950/50"
                >
                  <div className="relative rounded-xl overflow-hidden bg-[#10141A] aspect-[4/3]">
                    <img
                      src="/src/assets/images/ratan_tata_tribute_portrait_1795080277791.jpg"
                      alt="Complete charcoal portrait sketch of late Mr. Ratan Tata"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#121820]/70 to-transparent"
                    />
                  </div>
                </motion.div>

                {/* Single-Instance Dignified Memorial Typography */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.75, delay: 0.22, ease: EASE_OUT_EXPO }}
                  className="mt-7 text-center"
                >
                  <p className="text-sm italic text-amber-200/85 tracking-wide">
                    In loving memory of late
                  </p>
                  <h2
                    className="text-3xl md:text-4xl font-bold text-white tracking-tight mt-1.5"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Mr. Ratan Tata
                  </h2>

                  {/* Animated Champagne Hairline Divider */}
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <motion.span
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: 0.35, ease: EASE_OUT_EXPO }}
                      className="h-px w-14 bg-gradient-to-r from-transparent to-amber-200/60 origin-right"
                    />
                    <span className="text-sm font-mono tabular-nums tracking-widest text-amber-100">
                      1937 — 2024
                    </span>
                    <motion.span
                      initial={prefersReducedMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: 0.35, ease: EASE_OUT_EXPO }}
                      className="h-px w-14 bg-gradient-to-l from-transparent to-amber-200/60 origin-left"
                    />
                  </div>

                  <p className="text-xs text-slate-300 mt-4 max-w-xs mx-auto leading-relaxed">
                    Industrialist · Philanthropist · Visionary who proved that dignity and
                    compassion define true wealth.
                  </p>
                </motion.div>
              </div>

              {/* Interactive Candlelight Tribute Action */}
              <div className="mt-8 pt-6 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-xs text-slate-300">Community Homage</div>
                  <div className="text-sm font-mono tabular-nums font-semibold text-amber-100 mt-0.5">
                    {tributeCount.toLocaleString('en-IN')} Tributes Paid
                  </div>
                </div>

                <motion.button
                  type="button"
                  onClick={handlePayTribute}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
                    tributeHonoured
                      ? 'bg-amber-200/15 border-amber-200/40 text-amber-200'
                      : 'bg-[#212C3B] hover:bg-amber-200/15 border-amber-200/30 text-amber-100'
                  }`}
                >
                  {tributeHonoured ? (
                    <>
                      <Check className="w-4 h-4 text-amber-300" />
                      <span>Tribute Offered</span>
                    </>
                  ) : (
                    <>
                      <Flame className="w-4 h-4 text-amber-300" />
                      <span>Light a Tribute</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            {/* RIGHT COLUMN: Complete Narrative + Interactive Animated Chapters + Floating Piano Sketch */}
            <div className="lg:col-span-7 p-7 md:p-10 lg:p-12 flex flex-col justify-between">
              <div>
                {/* Top Eyebrow & Chapter Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-7 border-b border-slate-700/60">
                  <div className="text-xs font-semibold text-amber-200/90">
                    Our Guiding Inspiration · Honouring His Vision
                  </div>

                  {/* Interactive Segmented Tabs with Shared-Element layoutId */}
                  <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#141C26] border border-slate-700/70 self-start sm:self-auto">
                    {(
                      [
                        { id: 'vision', label: 'His Vision' },
                        { id: 'commitment', label: 'Our Commitment' },
                        { id: 'legacy', label: 'Timeless Legacy' },
                      ] as const
                    ).map((tab) => {
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                            isActive ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-slate-100'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="tributeActiveTabBg"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-lg bg-amber-200"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Animated Chapter Content Stage */}
                <AnimatePresence mode="wait">
                  {activeTab === 'vision' && (
                    <motion.div
                      key="vision"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="space-y-6"
                    >
                      {/* Complete, Uncut Iconic Quote */}
                      <blockquote
                        className="text-2xl md:text-[1.85rem] font-semibold italic text-white leading-[1.35] tracking-tight"
                        style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                      >
                        &ldquo;Can we make the benefits of India&apos;s growth and the luxuries that
                        only a few enjoy available to the common man of India?&rdquo;
                      </blockquote>

                      {/* Complete Gratitude Paragraphs (Exact complete wording from user content) */}
                      <div className="space-y-4 text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl">
                        <p>
                          Thank you, Mr. Tata, for everything you have done for this country, and
                          everything you stood for.
                        </p>
                        <p className="text-slate-200 font-medium">
                          The task ahead is clear, and we are committed now more than ever to
                          honouring your vision.
                        </p>
                      </div>

                      {/* Dark-Mode Luminous Champagne Engraving: Piano & German Shepherd Sketch */}
                      <div className="pt-4">
                        <div className="relative rounded-2xl bg-[#151D28] border border-slate-700/60 p-6 md:p-7 flex flex-col sm:flex-row items-center gap-6 overflow-hidden">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-8 bottom-0 w-56 h-40 rounded-full bg-amber-200/[0.06] blur-3xl"
                          />
                          <motion.div
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { y: [0, -5, 0] }
                            }
                            transition={{
                              duration: 5.5,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                            className="relative shrink-0 w-48 sm:w-52 flex items-center justify-center"
                          >
                            <img
                              src="/assets/aistudio/tribute_piano_dog_dark.png"
                              alt="Hand-drawn grand piano and loyal German Shepherd companion sketch honouring Mr. Ratan Tata"
                              referrerPolicy="no-referrer"
                              className="w-full h-auto object-contain drop-shadow-[0_0_18px_rgba(232,223,200,0.16)]"
                            />
                          </motion.div>

                          <div className="space-y-2.5 text-center sm:text-left">
                            <div className="text-xs font-semibold text-emerald-400">
                              Quiet Grace · Lifelong Compassion
                            </div>
                            <h3
                              className="text-lg font-bold text-white"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              Remembered Beyond Boardrooms
                            </h3>
                            <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                              From his love for playing the grand piano to his unwavering devotion to
                              stray and companion dogs, Mr. Tata reminded India that true greatness is
                              measured by kindness.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'commitment' && (
                    <motion.div
                      key="commitment"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="space-y-5"
                    >
                      <div>
                        <h3
                          className="text-2xl font-bold text-white tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Carrying Forward Inclusive Financial Access
                        </h3>
                        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                          Inspired by Mr. Ratan Tata&apos;s mission to bring world-class opportunity to
                          every Indian household, The Stock Solutions eliminates traditional cost
                          barriers across markets.
                        </p>
                      </div>

                      <div className="space-y-3 pt-1">
                        {COMMITMENT_PILLARS.map((pillar, idx) => (
                          <motion.div
                            key={pillar.index}
                            initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: idx * 0.08,
                              ease: EASE_OUT_EXPO,
                            }}
                            className="p-4 rounded-xl bg-[#161F2B] border border-slate-700/60 flex items-start gap-4"
                          >
                            <span className="text-sm font-mono tabular-nums font-bold text-amber-200 mt-0.5 shrink-0">
                              {pillar.index}
                            </span>
                            <div>
                              <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
                              <p className="text-xs md:text-sm text-slate-300 mt-1 leading-relaxed">
                                {pillar.detail}
                              </p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'legacy' && (
                    <motion.div
                      key="legacy"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                      className="space-y-5"
                    >
                      <div>
                        <h3
                          className="text-2xl font-bold text-white tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Milestones of a Nation Builder (1937 — 2024)
                        </h3>
                        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                          Decades of ethical leadership that shaped modern Indian industry and touched
                          millions of everyday lives.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                        {LEGACY_MILESTONES.map((item, idx) => (
                          <motion.div
                            key={item.year}
                            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.4,
                              delay: idx * 0.07,
                              ease: EASE_OUT_EXPO,
                            }}
                            className="p-4 rounded-xl bg-[#161F2B] border border-slate-700/60"
                          >
                            <div className="text-base font-mono tabular-nums font-bold text-amber-200">
                              {item.year}
                            </div>
                            <h4 className="text-sm font-bold text-white mt-1">{item.title}</h4>
                            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                              {item.detail}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer Action Bar inside Tribute Panel */}
              <div className="mt-8 pt-5 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-400">
                  The Stock Solutions · Committed to the Common Investor of India
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setActiveTab(
                      activeTab === 'vision'
                        ? 'commitment'
                        : activeTab === 'commitment'
                        ? 'legacy'
                        : 'vision'
                    )
                  }
                  className="inline-flex items-center gap-2 text-xs font-semibold text-amber-200 hover:text-amber-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {activeTab === 'vision'
                      ? 'Read Our Commitment'
                      : activeTab === 'commitment'
                      ? 'Explore Timeless Legacy'
                      : 'Return to His Vision'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
