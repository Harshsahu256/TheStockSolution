/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  Award,
  Layers,
  Wallet,
  Download,
  UserPlus,
  PieChart,
  BarChart3,
  SlidersHorizontal,
  PiggyBank,
  Quote,
  HelpCircle,
  PhoneCall,
  CandlestickChart,
  Star,
  Mail,
} from 'lucide-react';
import RatanTataTribute from './components/RatanTataTribute';
import DownloadAppSection, {
  APP_DOWNLOAD_URL,
  APP_DOWNLOAD_FILENAME,
} from './components/DownloadAppSection';
import ReviewBox from './components/ReviewBox';
import UsVsOthersSection from './components/UsVsOthersSection';
import CoursesSection from './components/CoursesSection';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SUPPORT_EMAIL = 'info@stocksolutions.co.in';

interface MarketInstrument {
  symbol: string;
  name: string;
  segment: 'EQUITY' | 'F&O' | 'COMMODITY' | 'FOREX';
  ltp: number;
  change: number;
  changePercent: number;
  high: number;
  low: number;
  maxLeverage: number;
  lotSize: number;
  candles: { open: number; high: number; low: number; close: number }[];
}

const MARKET_INSTRUMENTS: MarketInstrument[] = [
  {
    symbol: 'NIFTY 50 FUT',
    name: 'NSE Nifty 50 Index Futures',
    segment: 'F&O',
    ltp: 24865.40,
    change: +218.75,
    changePercent: +0.89,
    high: 24910.00,
    low: 24620.50,
    maxLeverage: 20,
    lotSize: 25,
    candles: [
      { open: 24630, high: 24680, low: 24610, close: 24665 },
      { open: 24665, high: 24720, low: 24650, close: 24705 },
      { open: 24705, high: 24715, low: 24670, close: 24685 },
      { open: 24685, high: 24760, low: 24680, close: 24750 },
      { open: 24750, high: 24810, low: 24735, close: 24795 },
      { open: 24795, high: 24830, low: 24770, close: 24780 },
      { open: 24780, high: 24855, low: 24775, close: 24840 },
      { open: 24840, high: 24910, low: 24825, close: 24865 },
    ],
  },
  {
    symbol: 'BANKNIFTY FUT',
    name: 'NSE Bank Nifty Index Futures',
    segment: 'F&O',
    ltp: 53420.80,
    change: +492.30,
    changePercent: +0.93,
    high: 53550.00,
    low: 52890.00,
    maxLeverage: 20,
    lotSize: 15,
    candles: [
      { open: 52910, high: 53040, low: 52890, close: 53010 },
      { open: 53010, high: 53150, low: 52980, close: 53120 },
      { open: 53120, high: 53140, low: 53040, close: 53060 },
      { open: 53060, high: 53260, low: 53050, close: 53240 },
      { open: 53240, high: 53380, low: 53210, close: 53350 },
      { open: 53350, high: 53490, low: 53320, close: 53460 },
      { open: 53460, high: 53480, low: 53360, close: 53380 },
      { open: 53380, high: 53550, low: 53370, close: 53420 },
    ],
  },
  {
    symbol: 'TATASTEEL',
    name: 'Tata Steel Ltd — NSE Equity',
    segment: 'EQUITY',
    ltp: 168.45,
    change: +4.85,
    changePercent: +2.96,
    high: 169.80,
    low: 163.20,
    maxLeverage: 10,
    lotSize: 100,
    candles: [
      { open: 163.5, high: 164.8, low: 163.2, close: 164.5 },
      { open: 164.5, high: 165.6, low: 164.1, close: 165.4 },
      { open: 165.4, high: 166.9, low: 165.2, close: 166.7 },
      { open: 166.7, high: 166.8, low: 165.9, close: 166.1 },
      { open: 166.1, high: 167.5, low: 166.0, close: 167.3 },
      { open: 167.3, high: 168.2, low: 167.0, close: 167.9 },
      { open: 167.9, high: 169.1, low: 167.6, close: 168.1 },
      { open: 168.1, high: 169.8, low: 167.9, close: 168.45 },
    ],
  },
  {
    symbol: 'GOLD MCX',
    name: 'MCX Gold Mini Futures (10g)',
    segment: 'COMMODITY',
    ltp: 78450.00,
    change: +640.00,
    changePercent: +0.82,
    high: 78620.00,
    low: 77780.00,
    maxLeverage: 20,
    lotSize: 1,
    candles: [
      { open: 77800, high: 77950, low: 77780, close: 77910 },
      { open: 77910, high: 78080, low: 77890, close: 78040 },
      { open: 78040, high: 78210, low: 78010, close: 78190 },
      { open: 78190, high: 78200, low: 78090, close: 78110 },
      { open: 78110, high: 78340, low: 78100, close: 78310 },
      { open: 78310, high: 78420, low: 78270, close: 78390 },
      { open: 78390, high: 78510, low: 78350, close: 78410 },
      { open: 78410, high: 78620, low: 78380, close: 78450 },
    ],
  },
  {
    symbol: 'CRUDEOIL MCX',
    name: 'MCX Crude Oil Futures (BBL)',
    segment: 'COMMODITY',
    ltp: 6142.00,
    change: -38.00,
    changePercent: -0.61,
    high: 6215.00,
    low: 6118.00,
    maxLeverage: 20,
    lotSize: 100,
    candles: [
      { open: 6205, high: 6215, low: 6180, close: 6185 },
      { open: 6185, high: 6195, low: 6165, close: 6172 },
      { open: 6172, high: 6188, low: 6168, close: 6182 },
      { open: 6182, high: 6185, low: 6150, close: 6158 },
      { open: 6158, high: 6165, low: 6135, close: 6140 },
      { open: 6140, high: 6155, low: 6130, close: 6150 },
      { open: 6150, high: 6152, low: 6120, close: 6128 },
      { open: 6128, high: 6148, low: 6118, close: 6142 },
    ],
  },
];

const HERO_KPIS = [
  {
    value: 'Leverage',
    title: 'Flexible Intraday Margin',
    subtitle: 'Flexible margin leverage on intraday trades & carry-forward holdings',
    accent: 'text-emerald-400',
    isMono: false,
    icon: TrendingUp,
  },
  {
    value: '₹0',
    title: 'Demat & AMC Charges',
    subtitle: 'Zero account opening cost and zero annual maintenance fee',
    accent: 'text-white',
    isMono: true,
    icon: ShieldCheck,
  },
  {
    value: 'All-In-One',
    title: 'Unified Multi-Asset Desk',
    subtitle: 'Trade NSE Equity, F&O, MCX Commodities & Forex from one margin wallet',
    accent: 'text-emerald-400',
    isMono: false,
    icon: Wallet,
  },
  {
    value: '24/7',
    title: 'Instant Bank Withdrawals',
    subtitle: 'Direct UPI, IMPS & NetBanking payout settlement in under 60 seconds',
    accent: 'text-rose-400',
    isMono: true,
    icon: Zap,
  },
];

const PRICING_CARDS = [
  {
    amount: '₹0',
    title: 'Account Opening',
    subtitle: 'Demat + Trading Account Charges',
    detail: 'Instant paperless activation with zero registration or setup fee.',
    icon: UserPlus,
  },
  {
    amount: '₹0',
    title: 'AMC*',
    subtitle: 'Account Maintenance Charges',
    detail: 'Lifetime zero annual maintenance charges on active trading accounts.',
    icon: ShieldCheck,
  },
  {
    amount: '₹0',
    title: 'Commissions',
    subtitle: 'For Mutual Funds and IPOs',
    detail: 'Direct plans and primary market applications with zero platform cut.',
    icon: PieChart,
  },
  {
    amount: '₹20',
    title: 'Brokerage*',
    subtitle: 'For Equity, F&O, Commodity and Currency Trades',
    detail: 'Flat cap per executed order across NSE, BSE, and MCX segments.',
    icon: BarChart3,
  },
];

const CAPABILITIES = [
  {
    index: '01.',
    title: 'Flexible Intraday & F&O Margin Leverage',
    description:
      'Trade NSE Futures, Options, MCX Commodities, and Global Indices with flexible margin leverage. Execute full-lot positions starting with just ₹10,000 capital.',
    metric: 'Flexible Intraday Leverage · Carry-Forward Holding Margin',
    span: 'lg:col-span-2',
    icon: Layers,
  },
  {
    index: '02.',
    title: '24/7 Instant Deposit & Withdrawal',
    description:
      'Automated UPI, IMPS, and NetBanking settlement engine processes deposits immediately and credits withdrawals to your verified bank account in under 60 seconds.',
    metric: 'Zero Withdrawal Fee · 24/7 Automated Bank Settlement',
    span: 'lg:col-span-1',
    icon: Zap,
  },
  {
    index: '03.',
    title: 'Single-Margin Multi-Asset Terminal',
    description:
      'Access Indian Equities, Nifty & BankNifty Weekly Options, MCX Gold/Silver/Crude, Forex, and Comex from a single unified wallet without segment transfer delays.',
    metric: 'NSE · BSE · MCX · Global Comex & Forex',
    span: 'lg:col-span-1',
    icon: Globe,
  },
  {
    index: '04.',
    title: 'No Hidden Taxes & Zero Platform Lock-In',
    description:
      'Keep more of your trading profits with transparent flat ₹20/order brokerage and flexible leverage prime tiers. Enjoy direct dealing-desk assistance and institutional-grade execution speed on every trade.',
    metric: 'Institutional Execution Speed · Dedicated Advisory Support in 10+ Indian Languages',
    span: 'lg:col-span-2',
    icon: Award,
  },
];

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  metric: string;
  rating: number;
}

const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'default-1',
    name: 'Rajeshwar Deshmukh',
    role: 'Full-Time Index Options Trader',
    location: 'Pune, Maharashtra',
    quote:
      'Before moving to The Stock Solutions, high margin blocks limited me to 2 lots of BankNifty. With flexible intraday margin leverage and flat ₹20 execution, my capital efficiency improved by 3.4x while withdrawals hit my bank within a minute.',
    metric: '+340% Capital Utilization · Member Since 2024',
    rating: 5,
  },
  {
    id: 'default-2',
    name: 'Arvind Bhai Patel',
    role: 'MCX Commodity & Bullion Trader',
    location: 'Ahmedabad, Gujarat',
    quote:
      'Trading Gold and Crude Oil late in the evening requires fast order execution and reliable Gujarati support. Their zero-AMC structure and instant UPI payouts make it the most dependable terminal I have used.',
    metric: '₹1.8L+ Annual Brokerage Saved · Verified MCX Desk',
    rating: 5,
  },
  {
    id: 'default-3',
    name: 'Karthik Subramanian',
    role: 'Positional Equity & F&O Strategist',
    location: 'Coimbatore, Tamil Nadu',
    quote:
      'I shifted my F&O trading desk here after experiencing sub-20ms execution speed during Thursday expiry. Zero slippage on market orders and transparent ₹0 account maintenance made it my primary trading platform.',
    metric: '< 18ms Order Execution · Active F&O Account',
    rating: 5,
  },
];

const FAQS = [
  {
    q: 'What is the minimum capital required to start trading on The Stock Solutions?',
    a: 'You can open your Demat and Trading account for ₹0 with instant paperless KYC. To start live leveraged trading across Equity, F&O, or MCX Commodities, you can begin with as little as ₹1,000 to ₹10,000.',
  },
  {
    q: 'How does margin leverage work for NSE F&O and MCX Commodities?',
    a: 'Margin leverage lets you take larger intraday positions across NSE Futures, Options, and MCX Commodities using lower blocked margin, with flexible carry-forward holding margin and automated stop-loss protection.',
  },
  {
    q: 'Are there any Account Opening, AMC, or Withdrawal charges?',
    a: 'No. Account opening is ₹0, lifetime Annual Maintenance Charges (AMC) are ₹0, and Mutual Fund/IPO commissions are ₹0. Equity, F&O, Commodity, and Currency trades carry a flat ₹20 brokerage cap per order with zero charges on deposits or instant withdrawals.',
  },
  {
    q: 'In which regional languages is customer and relationship manager support available?',
    a: 'Our dedicated dealing desk and support team operate 24/7 in Hindi, English, Gujarati, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, and Punjabi. You can also reach us anytime via email at info@stocksolutions.co.in.',
  },
];

export default function App() {
  const prefersReducedMotion = useReducedMotion();

  // Interactive terminal state
  const [selectedSymbol, setSelectedSymbol] = useState<string>(MARKET_INSTRUMENTS[0].symbol);
  const [selectedSegmentFilter, setSelectedSegmentFilter] = useState<string>('ALL');
  const [orderSide, setOrderSide] = useState<'BUY' | 'SELL'>('BUY');
  const [orderLots, setOrderLots] = useState<number>(2);
  const [selectedLeverage, setSelectedLeverage] = useState<number>(20);
  const [orderPreviewFeedback, setOrderPreviewFeedback] = useState<string | null>(null);

  // Interactive Calculator state
  const [calcCapital, setCalcCapital] = useState<number>(25000);
  const [calcLeverage, setCalcLeverage] = useState<number>(20);
  const [calcTradesPerDay, setCalcTradesPerDay] = useState<number>(10);
  const [showOriginalPricingCard, setShowOriginalPricingCard] = useState<boolean>(false);

  // FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Lead Capture Form state
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [segment, setSegment] = useState<string>('NSE Futures & Options (F&O)');
  const [accountMode, setAccountMode] = useState<'STANDARD' | 'PRO'>('STANDARD');
  const [language, setLanguage] = useState<string>('Hindi / English');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);

  const activeInstrument = useMemo(
    () => MARKET_INSTRUMENTS.find((item) => item.symbol === selectedSymbol) || MARKET_INSTRUMENTS[0],
    [selectedSymbol]
  );

  const filteredInstruments = useMemo(() => {
    if (selectedSegmentFilter === 'ALL') return MARKET_INSTRUMENTS;
    return MARKET_INSTRUMENTS.filter((item) => item.segment === selectedSegmentFilter);
  }, [selectedSegmentFilter]);

  const positionValue = activeInstrument.ltp * activeInstrument.lotSize * orderLots;
  const requiredMargin = Math.max(100, Math.round(positionValue / selectedLeverage));

  // Calculator derived metrics
  const buyingPower = calcCapital * calcLeverage;
  const traditionalBrokerageMonthly = calcTradesPerDay * 22 * 100;
  const stockSolutionsBrokerageMonthly = calcTradesPerDay * 22 * 20;
  const annualSavings = (traditionalBrokerageMonthly - stockSolutionsBrokerageMonthly) * 12;

  const isApkDownload = /\.apk(\?.*)?$/i.test(APP_DOWNLOAD_URL);
  const isExternalAppLink = /^https?:\/\//i.test(APP_DOWNLOAD_URL);

  const handlePreviewOrder = (side: 'BUY' | 'SELL') => {
    setOrderSide(side);
    const formattedValue = positionValue.toLocaleString('en-IN', { maximumFractionDigits: 0 });
    const formattedMargin = requiredMargin.toLocaleString('en-IN');
    setOrderPreviewFeedback(
      `Margin Estimate — ${side} ${orderLots} Lot(s) of ${activeInstrument.symbol} @ ₹${activeInstrument.ltp.toLocaleString('en-IN')} (Exposure: ₹${formattedValue} · Required Margin: ₹${formattedMargin} at ${selectedLeverage}x).`
    );
  };

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  // Compute SVG scale for candlestick chart
  const chartMin = Math.min(...activeInstrument.candles.map((c) => c.low));
  const chartMax = Math.max(...activeInstrument.candles.map((c) => c.high));
  const chartRange = Math.max(1, chartMax - chartMin);

  return (
    <div className="min-h-screen bg-[#161D27] text-[#F3F6FA] selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Bar Contract: Strictly 1 row, 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#131A23]/95 backdrop-blur-md border-b border-slate-700/60">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-6 py-3">
          {/* Zone 1: Brand logo only (crisp white backdrop like footer, no duplicate text) */}
          <a
            href="#"
            aria-label="The Stock Solutions Home"
            className="flex items-center shrink-0 group"
          >
            <img
              src="/assets/aistudio/Glossy_Bull_Market_Solutions_Logo_e2916a34.png"
              alt="The Stock Solutions Logo"
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain bg-white/95 px-2.5 py-1 rounded-lg shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
            />
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
            <a
              href="#terminal"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Markets
            </a>
            <a
              href="#pricing"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#calculator"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Calculator
            </a>
            <a
              href="#courses"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Courses
            </a>
            <a
              href="#capabilities"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#tribute"
              className="hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              Tribute
            </a>
          </nav>

          {/* Zone 3: Support Email + Direct APK Download App CTA */}
          <div className="flex items-center gap-5 shrink-0">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{SUPPORT_EMAIL}</span>
            </a>

            <motion.a
              href={APP_DOWNLOAD_URL}
              download={isApkDownload ? APP_DOWNLOAD_FILENAME : undefined}
              target={isExternalAppLink && !isApkDownload ? '_blank' : undefined}
              rel={isExternalAppLink && !isApkDownload ? 'noopener noreferrer' : undefined}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-md shadow-slate-950/30"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download App</span>
            </motion.a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO SECTION — Animation Signature: Fast Horizontal Sweep + 3D Terminal Tilt + Elastic KPI Pop */}
        <section className="relative pt-8 pb-10 md:pt-11 md:pb-12 border-b border-slate-700/60 overflow-hidden bg-[#161D27]">
          {/* Subtle Ambient Emerald Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0.08 }}
            animate={prefersReducedMotion ? { opacity: 0.08 } : { opacity: [0.06, 0.11, 0.06] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-emerald-500 blur-[140px]"
          />

          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Column: Fast Crisp Horizontal Slide-In from Left */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div>
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    className="text-xs md:text-sm font-semibold text-emerald-400 mb-3"
                  >
                    NSE · BSE · MCX · Global Markets · Instant Margin Activation
                  </motion.div>

                  <motion.h1
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -36 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
                    className="font-bold tracking-tight text-white leading-[1.12] mb-5"
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                      textWrap: 'balance',
                    }}
                  >
                    Command Every Market Move With{' '}
                    <span className="text-emerald-400">Leverage</span> &amp;{' '}
                    <span className="text-rose-400">₹0 Account Charges</span>
                  </motion.h1>

                  <motion.p
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
                    className="text-base md:text-lg text-slate-200 leading-relaxed max-w-2xl mb-6"
                  >
                    Trade Indian Equities, Nifty &amp; BankNifty Options, MCX Bullion, Energy, and
                    Global Currencies from a single unified margin account. Go live in 2 minutes
                    with zero maintenance fees, flat{' '}
                    <span className="text-white font-semibold font-mono tabular-nums">₹20</span>{' '}
                    order brokerage, and 24/7 instant bank withdrawals.
                  </motion.p>

                  {/* Unboxed Metadata Highlights (Zero-Pill Compliance) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45, delay: 0.24 }}
                    className="flex flex-wrap items-center gap-y-2 gap-x-3 text-xs md:text-sm text-slate-200 mb-9"
                  >
                    <span className="text-emerald-400 font-semibold">₹0 Account Opening</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span className="text-emerald-400 font-semibold">₹0 Lifetime AMC</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span>Intraday Margin Leverage</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span>Flat ₹20/Order Brokerage</span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span>24/7 UPI &amp; IMPS Payouts</span>
                  </motion.div>
                </div>

                {/* Primary CTAs — Snappy Spring Pop */}
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.28 }}
                  className="pt-2"
                >
                  <div className="flex flex-wrap items-center gap-4">
                    <motion.a
                      href="#open-account"
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-slate-950/35"
                    >
                      <span>Open Free Demat &amp; Trading Account</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href="#calculator"
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-medium text-slate-100 bg-[#202B3A] hover:bg-[#273447] border border-slate-600/60 rounded-xl transition-colors whitespace-nowrap shrink-0"
                    >
                      <Calculator className="w-4 h-4 text-emerald-400" />
                      <span>Calculate Margin Leverage</span>
                    </motion.a>
                  </div>
                  <p className="text-xs text-slate-400 mt-4">
                    Paperless instant activation · Support in Hindi, Gujarati, Marathi, Tamil,
                    Telugu &amp; English
                  </p>
                </motion.div>
              </div>

              {/* Right Column: Interactive Terminal — Perspective Scale & Slide-In from Right */}
              <motion.div
                id="terminal"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 40, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="lg:col-span-5 bg-[#202B3A] border border-slate-600/50 rounded-2xl p-6 flex flex-col justify-between shadow-2xl shadow-slate-950/30"
              >
                <div>
                  {/* Header & Interactive Segment Filter Tabs */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-700/70">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0">
                        <CandlestickChart className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-300">Live Margin Estimator</div>
                        <h2
                          className="text-base font-bold text-white"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          Multi-Asset Execution Desk
                        </h2>
                      </div>
                    </div>

                    {/* Interactive Filter Buttons */}
                    <div className="flex items-center gap-1 p-1 bg-[#151D28] border border-slate-700/70 rounded-lg">
                      {(['ALL', 'F&O', 'EQUITY', 'COMMODITY'] as const).map((seg) => (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => {
                            setSelectedSegmentFilter(seg);
                            const firstMatch =
                              seg === 'ALL'
                                ? MARKET_INSTRUMENTS[0]
                                : MARKET_INSTRUMENTS.find((m) => m.segment === seg);
                            if (firstMatch) setSelectedSymbol(firstMatch.symbol);
                          }}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            selectedSegmentFilter === seg
                              ? 'bg-emerald-500 text-slate-950 font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          {seg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Instrument Selector Tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-5">
                    {filteredInstruments.map((inst) => {
                      const isPositive = inst.change >= 0;
                      const isSelected = inst.symbol === activeInstrument.symbol;
                      return (
                        <button
                          key={inst.symbol}
                          type="button"
                          onClick={() => {
                            setSelectedSymbol(inst.symbol);
                            setOrderPreviewFeedback(null);
                          }}
                          className={`text-left p-2.5 rounded-xl border transition-all duration-150 ${
                            isSelected
                              ? 'bg-[#263447] border-emerald-400/80'
                              : 'bg-[#17202C] border-slate-700/60 hover:border-slate-500/70'
                          }`}
                        >
                          <div className="text-xs font-semibold text-white truncate">
                            {inst.symbol}
                          </div>
                          <div className="flex items-center justify-between gap-1 mt-1 font-mono tabular-nums text-xs">
                            <span className="text-slate-200">
                              ₹{inst.ltp.toLocaleString('en-IN')}
                            </span>
                            <span className={isPositive ? 'text-emerald-400' : 'text-rose-400'}>
                              {isPositive ? '+' : ''}
                              {inst.changePercent}%
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Instrument Chart & Price Header */}
                  <div className="bg-[#151D28] border border-slate-700/70 rounded-xl p-4 mb-5">
                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <div>
                        <div className="text-sm font-bold text-white">
                          {activeInstrument.symbol}
                        </div>
                        <div className="text-xs text-slate-300">{activeInstrument.name}</div>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className="text-lg font-bold text-white">
                          ₹{activeInstrument.ltp.toLocaleString('en-IN')}
                        </div>
                        <div
                          className={`text-xs font-medium ${
                            activeInstrument.change >= 0 ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {activeInstrument.change >= 0 ? '▲ +' : '▼ '}
                          {activeInstrument.change.toFixed(2)} ({activeInstrument.changePercent}%)
                        </div>
                      </div>
                    </div>

                    {/* Animated SVG Candlestick Chart — Fast Sequential Rise */}
                    <div className="h-28 w-full pt-2">
                      <svg
                        key={activeInstrument.symbol}
                        viewBox="0 0 320 96"
                        className="w-full h-full overflow-visible"
                        role="img"
                        aria-label={`Candlestick chart for ${activeInstrument.symbol}`}
                      >
                        <line
                          x1="0"
                          y1="16"
                          x2="320"
                          y2="16"
                          stroke="#334155"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                        <line
                          x1="0"
                          y1="48"
                          x2="320"
                          y2="48"
                          stroke="#334155"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                        <line
                          x1="0"
                          y1="80"
                          x2="320"
                          y2="80"
                          stroke="#334155"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />

                        {activeInstrument.candles.map((c, idx) => {
                          const xCenter = 22 + idx * 39;
                          const yHigh = 88 - ((c.high - chartMin) / chartRange) * 76;
                          const yLow = 88 - ((c.low - chartMin) / chartRange) * 76;
                          const yOpen = 88 - ((c.open - chartMin) / chartRange) * 76;
                          const yClose = 88 - ((c.close - chartMin) / chartRange) * 76;
                          const bullish = c.close >= c.open;
                          const color = bullish ? '#34D399' : '#FB7185';
                          const rectTop = Math.min(yOpen, yClose);
                          const rectHeight = Math.max(4, Math.abs(yClose - yOpen));

                          return (
                            <motion.g
                              key={idx}
                              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.3,
                                delay: idx * 0.035,
                                ease: EASE_OUT_EXPO,
                              }}
                            >
                              <line
                                x1={xCenter}
                                y1={yHigh}
                                x2={xCenter}
                                y2={yLow}
                                stroke={color}
                                strokeWidth="1.75"
                              />
                              <rect
                                x={xCenter - 9}
                                y={rectTop}
                                width="18"
                                height={rectHeight}
                                rx="2"
                                fill={color}
                              />
                            </motion.g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-slate-700/60 font-mono tabular-nums">
                      <span>High: ₹{activeInstrument.high.toLocaleString('en-IN')}</span>
                      <span>Low: ₹{activeInstrument.low.toLocaleString('en-IN')}</span>
                      <span>Lot: {activeInstrument.lotSize} Qty</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Order & Margin Ticket */}
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-300 mb-1.5">
                        Select Lots ({activeInstrument.lotSize} Qty/Lot)
                      </label>
                      <div className="flex items-center bg-[#151D28] border border-slate-700/70 rounded-lg p-1">
                        {[1, 2, 5, 10].map((lot) => (
                          <button
                            key={lot}
                            type="button"
                            onClick={() => setOrderLots(lot)}
                            className={`flex-1 py-1.5 text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap shrink-0 ${
                              orderLots === lot
                                ? 'bg-slate-700 text-white font-semibold'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {lot}L
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 mb-1.5">
                        Margin Leverage
                      </label>
                      <div className="flex items-center bg-[#151D28] border border-slate-700/70 rounded-lg p-1">
                        {[5, 10, 20, 50].map((lev) => (
                          <button
                            key={lev}
                            type="button"
                            onClick={() => setSelectedLeverage(lev)}
                            className={`flex-1 py-1.5 text-xs font-mono tabular-nums rounded-md transition-colors whitespace-nowrap shrink-0 ${
                              selectedLeverage === lev
                                ? 'bg-emerald-500/25 text-emerald-300 font-semibold'
                                : 'text-slate-300 hover:text-white'
                            }`}
                          >
                            {lev}x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Exposure vs Margin Required */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#151D28] border border-slate-700/70 text-xs font-mono tabular-nums">
                    <div>
                      <div className="text-slate-300 font-sans">Total Trade Exposure</div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        ₹{positionValue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-slate-300 font-sans">
                        Required Margin ({selectedLeverage}x)
                      </div>
                      <div className="text-sm font-bold text-emerald-400 mt-0.5">
                        ₹{requiredMargin.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>

                  {/* Buy / Sell Margin Preview Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() => handlePreviewOrder('BUY')}
                      className="py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      BUY @ ₹{activeInstrument.ltp.toLocaleString('en-IN')}
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                      onClick={() => handlePreviewOrder('SELL')}
                      className="py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-colors whitespace-nowrap shrink-0"
                    >
                      SELL @ ₹{activeInstrument.ltp.toLocaleString('en-IN')}
                    </motion.button>
                  </div>

                  <AnimatePresence>
                    {orderPreviewFeedback && (
                      <motion.div
                        key={orderSide + orderPreviewFeedback}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                        className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-xs text-emerald-200 leading-relaxed flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{orderPreviewFeedback}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* Full-Width 4-Column KPI Strip — Animation Signature: Fast Elastic Spring Pop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-7 border-t border-slate-700/60">
              {HERO_KPIS.map((kpi, idx) => {
                const IconComponent = kpi.icon;
                return (
                  <motion.div
                    key={kpi.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.86 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      type: 'spring',
                      stiffness: 340,
                      damping: 22,
                      delay: idx * 0.06,
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className="p-5 rounded-xl bg-[#202B3A] border border-slate-600/45 hover:border-emerald-400/50 transition-colors shadow-md shadow-slate-950/20"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`text-2xl md:text-3xl font-bold ${kpi.accent} ${
                          kpi.isMono ? 'font-mono tabular-nums' : ''
                        }`}
                        style={!kpi.isMono ? { fontFamily: 'var(--font-display)' } : undefined}
                      >
                        {kpi.value}
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-[#161D27] border border-slate-600/50 flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 text-emerald-400" />
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-white mt-2">{kpi.title}</div>
                    <div className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {kpi.subtitle}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. DOWNLOAD APP SECTION — Animation Signature: Slow Cinematic Zoom + Calm Floating CTA */}
        <DownloadAppSection />

        {/* 3. PRICING & BROKERAGE SECTION — Animation Signature: Alternating Up-Down Wave Cascade */}
        <section id="pricing" className="py-10 md:py-12 border-b border-slate-700/60 bg-[#161D27]">
          <div className="max-w-[1280px] mx-auto px-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7"
            >
              <div>
                <div className="text-xs font-semibold text-emerald-400 mb-2">
                  Transparent Fee Structure · Zero Hidden Costs
                </div>
                <h2
                  className="text-2xl md:text-4xl font-bold text-white tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                >
                  Unbeatable Zero-Cost Demat &amp; Flat ₹20 Brokerage
                </h2>
                <p className="text-sm md:text-base text-slate-300 mt-3 max-w-2xl">
                  Built so active intraday, F&amp;O, and commodity traders retain maximum profit on
                  every lot without paying percentage-based turnover fees.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowOriginalPricingCard(!showOriginalPricingCard)}
                className="px-4 py-2.5 text-xs font-medium text-slate-100 bg-[#202B3A] hover:bg-[#28364A] border border-slate-600/60 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                {showOriginalPricingCard
                  ? 'Hide Reference Fee Sheet'
                  : 'View Official Fee Schedule Card'}
              </button>
            </motion.div>

            {/* 4 Pricing Cards — Alternating Top-Down & Bottom-Up Wave */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRICING_CARDS.map((card, index) => {
                const IconComponent = card.icon;
                const enterFromY = index % 2 === 0 ? -28 : 28;
                return (
                  <motion.div
                    key={card.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: enterFromY }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: index * 0.1, ease: EASE_OUT_EXPO }}
                    whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                    className="p-7 rounded-2xl bg-[#202B3A] border border-slate-600/45 hover:border-emerald-400/60 transition-colors flex flex-col justify-between shadow-lg shadow-slate-950/20"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`text-4xl md:text-5xl font-bold font-mono tabular-nums tracking-tight ${
                            index === 3 ? 'text-rose-400' : 'text-emerald-400'
                          }`}
                        >
                          {card.amount}
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#161D27] border border-slate-600/50 flex items-center justify-center shrink-0">
                          <IconComponent
                            className={`w-5 h-5 ${
                              index === 3 ? 'text-rose-400' : 'text-emerald-400'
                            }`}
                          />
                        </div>
                      </div>
                      <h3
                        className="text-xl font-bold text-white mt-5"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {card.title}
                      </h3>
                      <p className="text-sm font-medium text-slate-200 mt-1.5">{card.subtitle}</p>
                    </div>
                    <p className="text-xs text-slate-300 mt-5 pt-4 border-t border-slate-700/60 leading-relaxed">
                      {card.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Animated Collapsible View of the Original Attached Fee Image */}
            <AnimatePresence>
              {showOriginalPricingCard && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="mt-8 p-6 rounded-2xl bg-[#202B3A] border border-slate-600/50 flex flex-col md:flex-row items-center gap-8"
                >
                  <img
                    src="/assets/aistudio/image_01b3cfc1.png"
                    alt="Official Account Opening, AMC, Commissions and Brokerage Schedule"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-sm rounded-xl border border-slate-600/50 object-contain"
                  />
                  <div className="space-y-3">
                    <h3
                      className="text-lg font-bold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      Verified Zero-Charge Demat Promise
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed max-w-xl">
                      Our standard schedule guarantees ₹0 Account Opening (Demat + Trading Account
                      Charges), ₹0 AMC* (Account Maintenance Charges), ₹0 Commissions for Mutual
                      Funds and IPOs, and flat ₹20 Brokerage* for Equity, F&amp;O, Commodity, and
                      Currency Trades.
                    </p>
                    <a
                      href="#open-account"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      <span>Claim ₹0 Account Opening Offer</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* 4. MARGIN & BROKERAGE CALCULATOR — Animation Signature: Fast Converging Split Curtains (Left + Right) */}
        <section id="calculator" className="py-10 md:py-12 border-b border-slate-700/60 bg-[#1B2430] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="lg:col-span-6 flex flex-col justify-between bg-[#222D3D] border border-slate-600/50 rounded-2xl p-7 shadow-xl shadow-slate-950/20"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0">
                      <SlidersHorizontal className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-semibold text-emerald-400">
                      Interactive Leverage &amp; Brokerage Calculator
                    </div>
                  </div>
                  <h2
                    className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-3"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Calculate Your Buying Power &amp; Annual Brokerage Savings
                  </h2>
                  <p className="text-sm text-slate-300 mb-8">
                    Adjust your initial trading capital, preferred leverage multiplier, and daily
                    order frequency to see your real-time exposure on The Stock Solutions.
                  </p>

                  <div className="space-y-6">
                    {/* Capital Slider */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label htmlFor="capital-range" className="text-slate-200 font-medium">
                          Your Trading Capital
                        </label>
                        <span className="font-mono tabular-nums font-bold text-emerald-400 text-base">
                          ₹{calcCapital.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <input
                        id="capital-range"
                        type="range"
                        min={5000}
                        max={200000}
                        step={5000}
                        value={calcCapital}
                        onChange={(e) => setCalcCapital(Number(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-slate-400 font-mono tabular-nums mt-1">
                        <span>₹5,000</span>
                        <span>₹50,000</span>
                        <span>₹1,00,000</span>
                        <span>₹2,00,000</span>
                      </div>
                    </div>

                    {/* Leverage Selector */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-slate-200 font-medium">Select Margin Leverage</span>
                        <span className="font-mono tabular-nums font-bold text-white">
                          {calcLeverage}x Multiplier
                        </span>
                      </div>
                      <div className="grid grid-cols-5 gap-2">
                        {[5, 10, 20, 50, 100].map((lev) => (
                          <button
                            key={lev}
                            type="button"
                            onClick={() => setCalcLeverage(lev)}
                            className={`py-2 text-xs font-mono tabular-nums rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                              calcLeverage === lev
                                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                                : 'bg-[#161E29] text-slate-200 border-slate-700/70 hover:border-slate-500'
                            }`}
                          >
                            {lev}x
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Daily Orders Slider */}
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <label htmlFor="orders-range" className="text-slate-200 font-medium">
                          Executed Orders Per Day
                        </label>
                        <span className="font-mono tabular-nums font-bold text-white">
                          {calcTradesPerDay} Orders / Day
                        </span>
                      </div>
                      <input
                        id="orders-range"
                        type="range"
                        min={2}
                        max={40}
                        step={2}
                        value={calcTradesPerDay}
                        onChange={(e) => setCalcTradesPerDay(Number(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-700/60 text-xs text-slate-300">
                  *Margin leverage applies to eligible NSE Futures, Options, and MCX Commodity
                  contracts with real-time risk management.
                </div>
              </motion.div>

              {/* Output Breakdown Card — Converges from Right */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 48 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="lg:col-span-6 bg-[#222D3D] border border-slate-600/50 rounded-2xl p-7 flex flex-col justify-between shadow-xl shadow-slate-950/20"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-300 mb-3">
                    Calculated Margin &amp; Savings
                  </div>
                  <div className="p-6 rounded-xl bg-[#161E29] border border-slate-700/70 mb-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs text-slate-300">
                        Total Market Buying Power (at {calcLeverage}x Leverage)
                      </div>
                      <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
                    </div>
                    <motion.div
                      key={buyingPower}
                      initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                      className="text-3xl md:text-5xl font-bold text-emerald-400 font-mono tabular-nums mt-2 origin-left"
                    >
                      ₹{buyingPower.toLocaleString('en-IN')}
                    </motion.div>
                    <div className="text-xs text-slate-300 mt-2">
                      With ₹{calcCapital.toLocaleString('en-IN')} capital, you can trade positions
                      worth ₹{buyingPower.toLocaleString('en-IN')} across Nifty, BankNifty &amp;
                      MCX.
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-xl bg-[#161E29] border border-slate-700/70">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs text-slate-300">Estimated Annual Savings</div>
                        <PiggyBank className="w-4 h-4 text-emerald-400 shrink-0" />
                      </div>
                      <motion.div
                        key={annualSavings}
                        initial={prefersReducedMotion ? false : { opacity: 0.5, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        className="text-2xl font-bold text-white font-mono tabular-nums mt-1.5 origin-left"
                      >
                        ₹{annualSavings.toLocaleString('en-IN')}
                      </motion.div>
                      <div className="text-xs text-emerald-400 mt-1">
                        Saved vs ₹100/lot traditional brokers
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#161E29] border border-slate-700/70">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs text-slate-300">Account Opening + AMC</div>
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      </div>
                      <div className="text-2xl font-bold text-emerald-400 font-mono tabular-nums mt-1.5">
                        ₹0 Forever
                      </div>
                      <div className="text-xs text-slate-300 mt-1">
                        Zero annual platform maintenance
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-5 border-t border-slate-700/60">
                  <div className="text-xs text-slate-200">
                    Ready to activate{' '}
                    <span className="text-white font-semibold font-mono tabular-nums">
                      {calcLeverage}x
                    </span>{' '}
                    margin on your account?
                  </div>
                  <motion.a
                    href="#open-account"
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Activate {calcLeverage}x Account Now</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. CORE CAPABILITIES BENTO GRID — Animation Signature: Slow Diagonal Depth Scale-In */}
        <section id="capabilities" className="py-10 md:py-12 border-b border-slate-700/60 bg-[#161D27] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="max-w-2xl mb-7"
            >
              <div className="text-xs font-semibold text-emerald-400 mb-2">
                Platform Architecture · Built for Indian Market Speed
              </div>
              <h2
                className="text-2xl md:text-4xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                Why Active Traders Switch to The Stock Solutions
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CAPABILITIES.map((cap, idx) => {
                const IconComponent = cap.icon;
                const diagonalX = idx % 2 === 0 ? -24 : 24;
                return (
                  <motion.div
                    key={cap.index}
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, x: diagonalX, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: idx * 0.12, ease: EASE_OUT_EXPO }}
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    className={`${cap.span} group p-7 rounded-2xl bg-[#202B3A] border border-slate-600/45 hover:border-emerald-400/50 transition-colors flex flex-col justify-between shadow-lg shadow-slate-950/20`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <div className="text-sm font-mono tabular-nums font-bold text-emerald-400">
                          {cap.index}
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#161D27] border border-slate-600/50 flex items-center justify-center text-emerald-400 shrink-0 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                          <IconComponent className="w-5 h-5" />
                        </div>
                      </div>
                      <h3
                        className="text-xl font-bold text-white mb-3"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {cap.title}
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">{cap.description}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-700/60 text-xs font-medium text-slate-300">
                      {cap.metric}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. US VS OTHERS COMPARISON — Animation Signature: 3x3 Staggered Column Cascade */}
        <UsVsOthersSection />

        {/* 7. TRADING COURSES & BOOKING FORM — Direct Email Delivery to info@stocksolutions.co.in */}
        <CoursesSection />

        {/* 8. SPECIAL MEMORIAL TRIBUTE SECTION — Animation Signature: Slow Reverent Curtain + Shimmer + Floating Engraving */}
        <RatanTataTribute />

        {/* 7. TESTIMONIALS — Animation Signature: Fanning Card Deck Reveal (Left Tilt, Center Lift, Right Tilt) */}
        <section className="py-10 md:py-12 border-b border-slate-700/60 bg-[#161D27] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="max-w-2xl mb-7"
            >
              <div className="text-xs font-semibold text-emerald-400 mb-2">
                Verified Trader Outcomes · Proof of Execution
              </div>
              <h2
                className="text-2xl md:text-4xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                Trusted by Active F&amp;O, Equity &amp; Commodity Traders Across India
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DEFAULT_TESTIMONIALS.map((item, idx) => {
                const fanInitial =
                  idx === 0
                    ? { opacity: 0, x: -30, rotate: -2.5 }
                    : idx === 1
                    ? { opacity: 0, y: 34, scale: 0.95 }
                    : { opacity: 0, x: 30, rotate: 2.5 };

                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : fanInitial}
                    whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: idx * 0.1, ease: EASE_OUT_EXPO }}
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    className="p-7 rounded-2xl bg-[#202B3A] border border-slate-600/45 hover:border-emerald-400/50 transition-colors flex flex-col justify-between shadow-lg shadow-slate-950/20"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="text-xs text-emerald-400 font-medium">{item.metric}</div>
                        <Quote className="w-4 h-4 text-slate-400 shrink-0" />
                      </div>
                      <div
                        className="flex items-center gap-1 mb-3.5"
                        aria-label={`Rated ${item.rating} out of 5 stars`}
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`w-3.5 h-3.5 ${
                              star <= item.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-600'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-slate-100 leading-relaxed mb-6">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-slate-700/60">
                      <div className="text-sm font-bold text-white">{item.name}</div>
                      <div className="text-xs text-slate-300 mt-0.5">
                        {item.role} · {item.location}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Standalone Review Submission Form */}
            <ReviewBox />
          </div>
        </section>

        {/* 8. FAQ SECTION — Animation Signature: Fast Alternating Left-Right Zip */}
        <section className="py-10 md:py-12 border-b border-slate-700/60 bg-[#1B2430] overflow-hidden">
          <div className="max-w-[960px] mx-auto px-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="text-center mb-7"
            >
              <div className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-emerald-400 mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Clear Answers · Margin &amp; Account Rules</span>
              </div>
              <h2
                className="text-2xl md:text-4xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const slideFromX = idx % 2 === 0 ? -30 : 30;
                return (
                  <motion.div
                    key={faq.q}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: slideFromX }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.38, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                    className="rounded-2xl bg-[#222D3D] border border-slate-600/45 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left text-sm md:text-base font-semibold text-white hover:text-emerald-400 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-300 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald-400' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                          className="px-5 pb-5 text-sm text-slate-200 leading-relaxed border-t border-slate-700/60 pt-3"
                        >
                          {faq.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 9. OPEN ACCOUNT SECTION — Animation Signature: Smooth Spotlight Scale-Up */}
        <section id="open-account" className="py-10 md:py-12 bg-[#161D27]">
          <div className="max-w-[1280px] mx-auto px-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#202B3A] border border-slate-600/50 rounded-3xl p-6 md:p-9 shadow-2xl shadow-slate-950/30"
            >
              {/* Left Column: Summary & Regional Trust Details */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <img
                    src="/assets/aistudio/Glossy_Bull_Market_Solutions_Logo_e2916a34.png"
                    alt="The Stock Solutions Logo"
                    referrerPolicy="no-referrer"
                    className="h-14 w-auto object-contain bg-white/95 px-3 py-1.5 rounded-xl mb-6"
                  />
                  <div className="text-xs font-semibold text-emerald-400 mb-2">
                    Instant Paperless Onboarding · 2-Minute Setup
                  </div>
                  <h2
                    className="text-2xl md:text-4xl font-bold text-white tracking-tight mb-4"
                    style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
                  >
                    Open Your ₹0 Demat &amp; Multi-Asset Trading Account Today
                  </h2>
                  <p className="text-sm text-slate-200 leading-relaxed mb-8">
                    Register below to unlock flexible intraday margin leverage, flat ₹20/order
                    brokerage, and 24/7 instant withdrawals with a dedicated relationship manager in
                    your preferred language.
                  </p>

                  <div className="space-y-4 text-sm text-slate-100">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white">
                          ₹0 Account Opening &amp; ₹0 AMC:
                        </span>{' '}
                        No setup charges or annual maintenance deductions.
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white">
                          Flexible Margin Leverage:
                        </span>{' '}
                        Trade NSE F&amp;O, Equity, and MCX Commodities with low margin blocks.
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-white">Instant 24/7 Payouts:</span>{' '}
                        Zero withdrawal fees via UPI, IMPS, and NetBanking.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-700/60 space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Dedicated Relationship Desk: Hindi · English · Gujarati · Marathi · Tamil ·
                      Telugu
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      24/7 Email Support:{' '}
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="text-white font-medium hover:text-emerald-400 transition-colors"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Lead Capture Form */}
              <div className="lg:col-span-7 bg-[#161E29] border border-slate-700/70 rounded-2xl p-6 md:p-8">
                <AnimatePresence mode="wait">
                  {formSubmitted ? (
                    <motion.div
                      key="submitted"
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className="h-full flex flex-col justify-center py-8 text-center"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto mb-5">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3
                        className="text-2xl font-bold text-white mb-2"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        Welcome to The Stock Solutions, {fullName}!
                      </h3>
                      <p className="text-sm text-slate-200 max-w-md mx-auto mb-6">
                        Your{' '}
                        <span className="text-emerald-400 font-semibold">
                          {accountMode === 'PRO'
                            ? 'Prime Pro Margin Trading Account'
                            : '₹0 Standard Demat & Trading Account'}
                        </span>{' '}
                        request for <span className="text-white font-medium">{segment}</span> has
                        been registered. Our {language} relationship manager will connect with you
                        at{' '}
                        <span className="font-mono tabular-nums text-white">+91 {phone}</span>{' '}
                        shortly.
                      </p>

                      <div className="max-w-md mx-auto w-full p-4 rounded-xl bg-[#202B3A] border border-slate-600/50 text-left text-xs font-mono tabular-nums space-y-1.5 mb-6">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Account Tier:</span>
                          <span className="text-emerald-400 font-bold">
                            {accountMode === 'PRO'
                              ? 'PRIME PRO MARGIN DESK'
                              : 'STANDARD LIVE TRADING'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Account Opening &amp; AMC:</span>
                          <span className="text-white">₹0.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Brokerage Plan:</span>
                          <span className="text-white">Flat ₹20 / Executed Order</span>
                        </div>
                      </div>

                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            setFormSubmitted(false);
                            setFullName('');
                            setPhone('');
                            setEmail('');
                          }}
                          className="px-5 py-2.5 text-xs font-semibold text-slate-100 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                        >
                          Register Another Trader
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      onSubmit={handleAccountSubmit}
                      className="space-y-5"
                      noValidate
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-700/60">
                        <div>
                          <h3
                            className="text-lg font-bold text-white"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            Quick Account Activation
                          </h3>
                          <p className="text-xs text-slate-300">
                            Select Standard Live Account or Prime Pro Margin Desk
                          </p>
                        </div>

                        {/* Animated Account Tier Switcher */}
                        <div className="flex items-center gap-1 p-1 bg-[#202B3A] border border-slate-600/50 rounded-lg">
                          {(
                            [
                              { id: 'STANDARD', label: 'Standard Live' },
                              { id: 'PRO', label: 'Prime Pro' },
                            ] as const
                          ).map((mode) => {
                            const isActive = accountMode === mode.id;
                            return (
                              <button
                                key={mode.id}
                                type="button"
                                onClick={() => setAccountMode(mode.id)}
                                className={`relative px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                  isActive
                                    ? 'text-slate-950'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {isActive && (
                                  <motion.span
                                    layoutId="accountModePill"
                                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                                    className="absolute inset-0 rounded-md bg-emerald-500"
                                  />
                                )}
                                <span className="relative z-10">{mode.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="full-name"
                            className="block text-xs font-medium text-slate-200 mb-1.5"
                          >
                            Full Name *
                          </label>
                          <input
                            id="full-name"
                            type="text"
                            required
                            placeholder="e.g. Vikramaditya Sharma"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#202B3A] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="mobile-number"
                            className="block text-xs font-medium text-slate-200 mb-1.5"
                          >
                            10-Digit Mobile Number (WhatsApp) *
                          </label>
                          <input
                            id="mobile-number"
                            type="tel"
                            required
                            placeholder="98765 43210"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#202B3A] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors font-mono tabular-nums"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="email-addr"
                            className="block text-xs font-medium text-slate-200 mb-1.5"
                          >
                            Email Address (Optional)
                          </label>
                          <input
                            id="email-addr"
                            type="email"
                            placeholder="trader@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#202B3A] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="segment-select"
                            className="block text-xs font-medium text-slate-200 mb-1.5"
                          >
                            Primary Trading Segment
                          </label>
                          <select
                            id="segment-select"
                            value={segment}
                            onChange={(e) => setSegment(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#202B3A] border border-slate-600/55 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                          >
                            <option value="NSE Futures & Options (F&O)">
                              NSE Futures &amp; Options (F&amp;O)
                            </option>
                            <option value="MCX Commodities (Gold, Silver, Crude)">
                              MCX Commodities (Gold, Silver, Crude)
                            </option>
                            <option value="NSE & BSE Equity Intraday">
                              NSE &amp; BSE Equity Intraday
                            </option>
                            <option value="All Segments (Unified Margin Leverage)">
                              All Segments (Unified Margin Leverage)
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="lang-select"
                          className="block text-xs font-medium text-slate-200 mb-1.5"
                        >
                          Preferred Desk Language
                        </label>
                        <select
                          id="lang-select"
                          value={language}
                          onChange={(e) => setLanguage(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#202B3A] border border-slate-600/55 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                        >
                          <option value="Hindi / English">Hindi / English</option>
                          <option value="Gujarati">Gujarati</option>
                          <option value="Marathi">Marathi</option>
                          <option value="Tamil / Telugu">Tamil / Telugu</option>
                          <option value="Kannada / Malayalam">Kannada / Malayalam</option>
                        </select>
                      </div>

                      {formError && (
                        <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-200">
                          {formError}
                        </div>
                      )}

                      <motion.button
                        type="submit"
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-sm font-semibold text-slate-950 bg-emerald-500 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>
                          {accountMode === 'PRO'
                            ? 'Activate Prime Pro Margin Desk'
                            : 'Open ₹0 Demat & Trading Account'}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </motion.button>

                      <p className="text-xs text-slate-300 text-center">
                        Zero account opening charges · Zero AMC · Instant activation confirmation
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-slate-700/60 bg-[#121922] py-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-700/60">
            <a href="#" className="flex items-center gap-3.5 group">
              <img
                src="/assets/aistudio/Glossy_Bull_Market_Solutions_Logo_e2916a34.png"
                alt="The Stock Solutions Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain bg-white/95 px-2.5 py-1 rounded-lg transition-transform duration-200 group-hover:scale-105"
              />
              <div>
                <div
                  className="text-base font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  The Stock Solutions
                </div>
                <div className="text-xs text-slate-300">
                  Multi-Asset Trading · ₹0 Account Opening · Flexible Margin Leverage
                </div>
              </div>
            </a>

            <div className="flex flex-col items-start md:items-end gap-3">
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Support: {SUPPORT_EMAIL}</span>
              </a>

              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
                <a href="#terminal" className="hover:text-white transition-colors">
                  Markets
                </a>
                <a
                  href={APP_DOWNLOAD_URL}
                  download={isApkDownload ? APP_DOWNLOAD_FILENAME : undefined}
                  target={isExternalAppLink && !isApkDownload ? '_blank' : undefined}
                  rel={isExternalAppLink && !isApkDownload ? 'noopener noreferrer' : undefined}
                  className="hover:text-white transition-colors"
                >
                  Download App
                </a>
                <a href="#pricing" className="hover:text-white transition-colors">
                  Pricing Schedule
                </a>
                <a href="#calculator" className="hover:text-white transition-colors">
                  Margin Calculator
                </a>
                <a href="#courses" className="hover:text-white transition-colors">
                  Courses
                </a>
                <a href="#tribute" className="hover:text-white transition-colors">
                  Ratan Tata Tribute
                </a>
                <a href="#open-account" className="hover:text-white transition-colors">
                  Open Account
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} The Stock Solutions. All rights reserved.</p>
            <p className="max-w-xl sm:text-right">
              Risk Disclosure: Trading in leveraged Equities, Futures &amp; Options, and Commodities
              involves market risk. Please assess your risk appetite and utilize stop-loss controls.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
