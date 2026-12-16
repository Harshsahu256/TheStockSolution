/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  TrendingUp,
  BadgePercent,
  UserCheck,
  ShieldCheck,
  Clock,
  Zap,
  Headphones,
  FileCheck2,
  Globe,
  Scale,
} from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const COMPARISON_ITEMS = [
  {
    title: 'Margin Leverage',
    description:
      'Unlock stronger buying power across intraday and derivatives positions without heavy margin lock-ins.',
    usValue: 'High Flexible',
    otherValue: 'Other Brokers: 2x–5x Cap',
    icon: TrendingUp,
  },
  {
    title: 'Brokerage Costs',
    description:
      'Retain a bigger share of every winning trade with lean, transparent execution pricing across segments.',
    usValue: 'Ultra-Low Flat',
    otherValue: 'Other Brokers: ₹20–₹50 / Trade',
    icon: BadgePercent,
  },
  {
    title: 'Dedicated RM Desk',
    description:
      'Direct access to a personal relationship manager for trade assistance, guidance, and priority resolution.',
    usValue: '1-on-1 Personal',
    otherValue: 'Other Brokers: Shared Queue',
    icon: UserCheck,
  },
  {
    title: 'Tax & Cost Efficiency',
    description:
      'Engineered for active traders focused on cleaner capital management and lower platform overhead.',
    usValue: '0% Extra Tax',
    otherValue: 'Other Brokers: Up to 20% Burden',
    icon: ShieldCheck,
  },
  {
    title: 'Account Activation',
    description:
      'Get live on the markets rapidly with streamlined onboarding and zero multi-day approval waits.',
    usValue: 'Under 2 Mins',
    otherValue: 'Other Brokers: 5–7 Days',
    icon: Clock,
  },
  {
    title: 'Deposits & Payouts',
    description:
      'Move capital smoothly with round-the-clock UPI, IMPS, and bank settlements whenever you need funds.',
    usValue: 'Instant 24/7',
    otherValue: 'Other Brokers: 1–3 Working Days',
    icon: Zap,
  },
  {
    title: 'Live Human Support',
    description:
      'Reach real regional-language trading specialists during every domestic and global market session.',
    usValue: '24×7 Live Desk',
    otherValue: 'Other Brokers: Limited Hours',
    icon: Headphones,
  },
  {
    title: 'Fast Onboarding',
    description:
      'Hassle-free account setup designed for speed and trader convenience without tedious paperwork.',
    usValue: 'Zero Hassle',
    otherValue: 'Other Brokers: Lengthy Paperwork',
    icon: FileCheck2,
  },
  {
    title: 'Global Market Access',
    description:
      'Tap into a wider set of opportunities across domestic indices, bullion, energy, and global markets.',
    usValue: 'Global Access',
    otherValue: 'Other Brokers: Restricted Scripts',
    icon: Globe,
  },
];

export default function UsVsOthersSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="us-vs-others"
      className="relative py-10 md:py-12 border-b border-slate-700/60 bg-[#18212C] overflow-hidden"
    >
      {/* Subtle emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[240px] rounded-full bg-emerald-400/[0.06] blur-[130px]"
      />

      <div className="max-w-[1280px] mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-2">
              <Scale className="w-4 h-4 shrink-0" />
              <span>Side-By-Side Trader Advantage</span>
            </div>
            <h2
              className="text-2xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Us Vs Others
            </h2>
          </div>

          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            See how <span className="text-white font-semibold">The Stock Solutions</span> compares
            against conventional brokerage platforms on speed, capital efficiency, and support.
          </p>
        </motion.div>

        {/* 3x3 Comparison Card Grid — Distinct Cascade Pop + Subtle Glow Card Depth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {COMPARISON_ITEMS.map((item, idx) => {
            const IconComponent = item.icon;
            const col = idx % 3;
            const initialOffset =
              col === 0 ? { x: -18, y: 18 } : col === 1 ? { x: 0, y: 24 } : { x: 18, y: 18 };

            return (
              <motion.div
                key={item.title}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 0.95, x: initialOffset.x, y: initialOffset.y }
                }
                whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08 + Math.floor(idx / 3) * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className="group relative rounded-2xl bg-gradient-to-b from-[#233041] to-[#1D2735] border border-slate-600/50 hover:border-emerald-400/60 p-6 flex flex-col justify-between shadow-lg shadow-slate-950/25 transition-colors overflow-hidden"
              >
                {/* Subtle top-right emerald sheen on card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-emerald-400/[0.07] blur-2xl group-hover:bg-emerald-400/[0.14] transition-colors"
                />

                <div>
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h3
                      className="text-lg font-bold text-white tracking-tight"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>
                    <div className="w-9 h-9 rounded-lg bg-[#151D28] border border-slate-600/55 flex items-center justify-center text-emerald-400 shrink-0 transition-transform duration-200 group-hover:scale-110">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                {/* Recessed Comparison Stat Well */}
                <div className="rounded-xl bg-[#141C27] border border-slate-700/70 group-hover:border-emerald-500/35 px-4 py-3.5 text-center transition-colors">
                  <div
                    className="text-lg md:text-xl font-bold text-emerald-400 tracking-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.usValue}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{item.otherValue}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
