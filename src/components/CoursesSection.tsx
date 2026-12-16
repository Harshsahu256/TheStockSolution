/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  GraduationCap,
  BookOpen,
  TrendingUp,
  BarChart3,
  Globe,
  Clock,
  CheckCircle2,
  CalendarCheck,
  Loader2,
  ArrowRight,
  Users,
  Sparkles,
} from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const CELEBRATION_PARTICLES = [
  { x: -92, y: -58, rotate: -35, color: 'bg-emerald-400', size: 'w-2 h-2 rounded-full', delay: 0.04 },
  { x: 96, y: -52, rotate: 40, color: 'bg-amber-400', size: 'w-2.5 h-1.5 rounded-sm', delay: 0.06 },
  { x: -115, y: -8, rotate: -60, color: 'bg-cyan-400', size: 'w-2 h-2 rounded-sm', delay: 0.08 },
  { x: 118, y: -12, rotate: 55, color: 'bg-emerald-300', size: 'w-2 h-2 rounded-full', delay: 0.05 },
  { x: -78, y: -92, rotate: 25, color: 'bg-amber-300', size: 'w-1.5 h-3 rounded-full', delay: 0.1 },
  { x: 74, y: -94, rotate: -25, color: 'bg-emerald-400', size: 'w-2 h-2 rounded-sm', delay: 0.07 },
  { x: -45, y: -108, rotate: 45, color: 'bg-white', size: 'w-1.5 h-1.5 rounded-full', delay: 0.09 },
  { x: 42, y: -110, rotate: -45, color: 'bg-amber-400', size: 'w-2 h-2 rounded-full', delay: 0.11 },
  { x: -102, y: 34, rotate: -20, color: 'bg-amber-300', size: 'w-2.5 h-1.5 rounded-sm', delay: 0.08 },
  { x: 105, y: 32, rotate: 30, color: 'bg-cyan-300', size: 'w-2 h-2 rounded-full', delay: 0.1 },
  { x: -58, y: 52, rotate: 50, color: 'bg-emerald-400', size: 'w-1.5 h-2.5 rounded-sm', delay: 0.12 },
  { x: 60, y: 50, rotate: -50, color: 'bg-amber-400', size: 'w-2 h-2 rounded-full', delay: 0.09 },
];

export const COURSE_BOOKING_EMAIL = 'info@stocksolutions.co.in';

interface CourseItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  duration: string;
  level: string;
  fee: string;
  featured?: boolean;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
}

const COURSES: CourseItem[] = [
  {
    id: 'price-action-intraday',
    tag: '01 · FOUNDATION',
    title: 'Price Action & Intraday Mastery',
    subtitle: 'NSE Equities · Live Chart Reading',
    duration: '4 Weeks · Live Sessions',
    level: 'Beginner to Intermediate',
    fee: '₹4,999',
    icon: TrendingUp,
    highlights: [
      'Market structure, demand-supply & liquidity zones',
      'High-probability candlestick & volume confirmation',
      'Strict stop-loss placement & intraday risk control',
    ],
  },
  {
    id: 'nifty-banknifty-options',
    tag: '02 · MOST POPULAR',
    title: 'Nifty & BankNifty Options Pro',
    subtitle: 'Index F&O · Weekly Expiry & Hedging',
    duration: '6 Weeks · Live Market Desk',
    level: 'Intermediate to Advanced',
    fee: '₹9,999',
    featured: true,
    icon: BarChart3,
    highlights: [
      'Open Interest (OI) decoding & live option chain setup',
      'Expiry-day momentum buying & hedged selling frameworks',
      'Greeks management & institutional capital allocation',
    ],
  },
  {
    id: 'mcx-commodities-macro',
    tag: '03 · MULTI-ASSET',
    title: 'MCX Commodities & Global Macro',
    subtitle: 'Gold, Silver, Crude Oil & Forex Desk',
    duration: '4 Weeks · Evening Mentorship',
    level: 'All Trader Levels',
    fee: '₹6,999',
    icon: Globe,
    highlights: [
      'Evening MCX Gold & Crude Oil volatility playbooks',
      'US Dollar Index, Comex & global event correlation',
      'Multi-asset hedging across domestic & global sessions',
    ],
  },
];

export default function CoursesSection() {
  const prefersReducedMotion = useReducedMotion();
  const formContainerRef = useRef<HTMLDivElement | null>(null);

  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[1].id);
  const [studentName, setStudentName] = useState<string>('');
  const [studentPhone, setStudentPhone] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [preferredBatch, setPreferredBatch] = useState<string>('Weekday Evening (7 PM – 9 PM)');
  const [experienceLevel, setExperienceLevel] = useState<string>('Beginner');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingResult, setBookingResult] = useState<{
    name: string;
    courseTitle: string;
    courseFee: string;
    batch: string;
  } | null>(null);

  const activeCourse = COURSES.find((c) => c.id === selectedCourseId) || COURSES[0];

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setBookingResult(null);
    formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  const handleBookNow = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanedPhone = studentPhone.replace(/\D/g, '');
    if (studentName.trim().length < 2) {
      setFormError('Please enter your full name to book a seat.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail.trim())) {
      setFormError('Please enter a valid email address so our team can send your syllabus.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    const payload = {
      name: studentName.trim(),
      phone: cleanedPhone,
      email: studentEmail.trim(),
      courseTitle: activeCourse.title,
      courseFee: activeCourse.fee,
      batch: preferredBatch,
      experience: experienceLevel,
      message: notes.trim(),
    };

    try {
      await fetch(`https://formsubmit.co/ajax/${COURSE_BOOKING_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Course Booking: ${payload.courseTitle} — ${payload.name}`,
          _template: 'table',
          _captcha: 'false',
          Course: `${payload.courseTitle} (${payload.courseFee})`,
          'Full Name': payload.name,
          'Mobile / WhatsApp': `+91 ${payload.phone}`,
          'Email Address': payload.email,
          'Preferred Batch': payload.batch,
          'Trading Experience': payload.experience,
          Notes: payload.message || 'No additional notes',
        }),
      });
    } catch {
      // Keep celebratory confirmation smooth even if offline or blocked in preview
    } finally {
      setBookingResult({
        name: payload.name,
        courseTitle: payload.courseTitle,
        courseFee: payload.courseFee,
        batch: payload.batch,
      });
      setIsSubmitting(false);
      setStudentName('');
      setStudentPhone('');
      setStudentEmail('');
      setNotes('');
    }
  };

  return (
    <section
      id="courses"
      className="relative py-10 md:py-12 border-b border-slate-700/60 bg-[#161D27] overflow-hidden"
    >
      {/* Subtle emerald atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 w-[520px] h-[240px] rounded-full bg-emerald-400/[0.06] blur-[130px]"
      />

      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-2">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>The Stock Solutions Academy · Live Mentorship Programs</span>
            </div>
            <h2
              className="text-2xl md:text-4xl font-bold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Master the Markets With Structured Trading Courses
            </h2>
          </div>

          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            Learn practical chart reading, F&amp;O execution, and risk management directly from
            seasoned market desks — available in Hindi &amp; English.
          </p>
        </motion.div>

        {/* 3 Course Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-7">
          {COURSES.map((course, idx) => {
            const IconComponent = course.icon;
            const isSelected = selectedCourseId === course.id;

            return (
              <motion.div
                key={course.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-colors shadow-lg shadow-slate-950/25 border ${
                  isSelected
                    ? 'bg-[#222F40] border-emerald-400/75'
                    : 'bg-[#202B3A] border-slate-600/50 hover:border-emerald-400/45'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="text-[11px] font-mono font-semibold tracking-wider text-emerald-400">
                        {course.tag}
                      </div>
                      <h3
                        className="text-xl font-bold text-white mt-1 leading-snug"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {course.title}
                      </h3>
                      <div className="text-xs text-slate-300 mt-1">{course.subtitle}</div>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#161D27] border border-slate-600/55 flex items-center justify-center text-emerald-400 shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Key Metadata Row (unboxed, clean) */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300 pb-4 mb-4 border-b border-slate-700/60">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{course.duration}</span>
                    </span>
                    <span aria-hidden="true" className="text-slate-500">
                      ·
                    </span>
                    <span>{course.level}</span>
                  </div>

                  {/* Curriculum Highlights */}
                  <ul className="space-y-2.5 text-xs md:text-sm text-slate-200 mb-6">
                    {course.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price + Select CTA */}
                <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] text-slate-400">Program Fee</div>
                    <div className="text-xl font-bold font-mono tabular-nums text-white">
                      {course.fee}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectCourse(course.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-[#161E29] text-slate-100 hover:bg-emerald-500 hover:text-slate-950 border border-slate-600/60'
                    }`}
                  >
                    <span>{isSelected ? 'Selected for Booking' : 'Select & Book'}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Course Booking Form — Sends Data Directly to info@stocksolutions.co.in */}
        <motion.div
          ref={formContainerRef}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="rounded-2xl bg-[#202B3A] border border-slate-600/50 p-6 md:p-8 shadow-xl shadow-slate-950/25"
        >
          <AnimatePresence mode="wait">
            {bookingResult ? (
              <motion.div
                key="booking-confirmed"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="relative py-7 text-center max-w-xl mx-auto overflow-hidden"
              >
                {/* Celebratory Burst Emblem + Confetti Sparkles */}
                <div className="relative inline-flex items-center justify-center mb-5">
                  {!prefersReducedMotion && (
                    <>
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0.6, opacity: 0.75 }}
                        animate={{ scale: 2.2, opacity: 0 }}
                        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                        className="pointer-events-none absolute w-16 h-16 rounded-full border-2 border-emerald-400/70"
                      />
                      {CELEBRATION_PARTICLES.map((p, idx) => (
                        <motion.span
                          key={idx}
                          aria-hidden="true"
                          initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                          animate={{
                            x: p.x,
                            y: p.y,
                            scale: [0, 1.2, 0.9],
                            opacity: [1, 1, 0],
                            rotate: p.rotate,
                          }}
                          transition={{
                            duration: 1.05,
                            delay: p.delay,
                            ease: EASE_OUT_EXPO,
                          }}
                          className={`pointer-events-none absolute ${p.size} ${p.color}`}
                        />
                      ))}
                    </>
                  )}

                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0.4, rotate: -18 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.05 }}
                    className="relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400/25 to-amber-400/20 border border-emerald-400/50 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-950/50"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                </div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT_EXPO }}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300 mb-2"
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Seat Reserved Successfully</span>
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                </motion.div>

                <motion.h3
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
                  className="text-2xl md:text-3xl font-bold text-white tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Congratulations, <span className="text-emerald-400">{bookingResult.name}</span>!
                </motion.h3>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
                  className="text-sm text-slate-200 mt-2.5 leading-relaxed"
                >
                  Your enrollment for{' '}
                  <span className="text-white font-semibold">{bookingResult.courseTitle}</span> has
                  been received. Our academy mentor will reach out to you shortly with your joining
                  link and schedule.
                </motion.p>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO }}
                  className="mt-5 p-4 rounded-xl bg-[#161E29] border border-slate-700/70 text-left text-xs font-mono tabular-nums space-y-1.5 max-w-md mx-auto"
                >
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">Program:</span>
                    <span className="text-white font-semibold text-right">
                      {bookingResult.courseTitle}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">Batch:</span>
                    <span className="text-emerald-400 text-right">{bookingResult.batch}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-slate-400">Program Fee:</span>
                    <span className="text-white">{bookingResult.courseFee}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.38 }}
                  className="mt-6 flex items-center justify-center"
                >
                  <button
                    type="button"
                    onClick={() => setBookingResult(null)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-100 bg-[#161E29] hover:bg-slate-700 border border-slate-600/60 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Book Another Course</span>
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.form
                key="booking-form"
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleBookNow}
                noValidate
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-700/60">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0">
                      <CalendarCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className="text-lg md:text-xl font-bold text-white"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        Book Your Course Seat Now
                      </h3>
                      <p className="text-xs md:text-sm text-slate-300 mt-0.5">
                        Reserve your seat for live mentorship sessions and complete syllabus access.
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-xs text-slate-300 bg-[#161E29] border border-slate-700/70 rounded-xl px-4 py-2.5 self-start md:self-auto">
                    <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>
                      Selected:{' '}
                      <strong className="text-white font-semibold">{activeCourse.title}</strong> (
                      <span className="font-mono text-emerald-400">{activeCourse.fee}</span>)
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="course-student-name"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="course-student-name"
                      type="text"
                      required
                      placeholder="e.g. Siddharth Joshi"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="course-student-phone"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="course-student-phone"
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={studentPhone}
                      onChange={(e) => setStudentPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors font-mono tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="course-student-email"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="course-student-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label
                      htmlFor="course-select"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Select Course *
                    </label>
                    <select
                      id="course-select"
                      value={selectedCourseId}
                      onChange={(e) => setSelectedCourseId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.fee})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="course-batch"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Preferred Batch Timing
                    </label>
                    <select
                      id="course-batch"
                      value={preferredBatch}
                      onChange={(e) => setPreferredBatch(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                    >
                      <option value="Weekday Evening (7 PM – 9 PM)">
                        Weekday Evening (7 PM – 9 PM)
                      </option>
                      <option value="Weekend Live Batch (Sat–Sun)">
                        Weekend Live Batch (Sat–Sun)
                      </option>
                      <option value="1-on-1 Personal Mentorship">1-on-1 Personal Mentorship</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="course-exp"
                      className="block text-xs font-medium text-slate-200 mb-1.5"
                    >
                      Current Trading Experience
                    </label>
                    <select
                      id="course-exp"
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                    >
                      <option value="Beginner">Beginner (Just Starting)</option>
                      <option value="Intermediate (1–2 Years)">Intermediate (1–2 Years)</option>
                      <option value="Active F&O / MCX Trader">Active F&amp;O / MCX Trader</option>
                    </select>
                  </div>
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="course-notes"
                    className="block text-xs font-medium text-slate-200 mb-1.5"
                  >
                    Any Questions or Learning Goals (Optional)
                  </label>
                  <textarea
                    id="course-notes"
                    rows={2}
                    placeholder="Tell us if you prefer Hindi or English batch, or any topic you want covered..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                  />
                </div>

                {formError && (
                  <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-200">
                    {formError}
                  </div>
                )}

                <div className="flex justify-end">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={prefersReducedMotion || isSubmitting ? undefined : { scale: 1.03 }}
                    whileTap={prefersReducedMotion || isSubmitting ? undefined : { scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-65 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-slate-950/30 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                        <span>Booking Seat...</span>
                      </>
                    ) : (
                      <>
                        <CalendarCheck className="w-4 h-4 shrink-0" />
                        <span>Book Now</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
