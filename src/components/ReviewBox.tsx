/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Star, Send, CheckCircle2, MessageSquarePlus } from 'lucide-react';

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ReviewBox() {
  const prefersReducedMotion = useReducedMotion();

  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [submittedRating, setSubmittedRating] = useState<number>(5);

  const activeRating = hoveredRating || rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      setError('Please enter your name before submitting your review.');
      return;
    }
    if (comment.trim().length < 8) {
      setError('Please write a short review (at least 8 characters).');
      return;
    }

    setError(null);
    setSubmittedName(name.trim());
    setSubmittedRating(rating);
    setName('');
    setRole('');
    setLocation('');
    setComment('');
    setRating(5);
  };

  return (
    <motion.div
      id="write-review"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="mt-7 rounded-2xl bg-[#202B3A] border border-slate-600/50 p-6 md:p-8 shadow-xl shadow-slate-950/25"
    >
      <AnimatePresence mode="wait">
        {submittedName ? (
          <motion.div
            key="review-success"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 340, damping: 24 }}
            className="py-4 text-center max-w-lg mx-auto"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <h3
              className="text-xl md:text-2xl font-bold text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Your Review Has Been Submitted!
            </h3>

            <div
              className="flex items-center justify-center gap-1 mt-2.5"
              aria-label={`Rated ${submittedRating} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-4 h-4 ${
                    star <= submittedRating
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-600'
                  }`}
                />
              ))}
            </div>

            <p className="text-sm text-slate-200 mt-3 leading-relaxed">
              Thank you, <span className="text-white font-semibold">{submittedName}</span>! Your
              review has been submitted successfully. We truly appreciate your feedback.
            </p>

            <button
              type="button"
              onClick={() => setSubmittedName(null)}
              className="mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-slate-100 bg-[#161E29] hover:bg-slate-700 border border-slate-600/60 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageSquarePlus className="w-4 h-4 text-emerald-400" />
              <span>Write Another Review</span>
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="review-form"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-700/60">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-400 shrink-0">
                  <MessageSquarePlus className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="text-lg md:text-xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Share Your Trading Experience
                  </h3>
                  <p className="text-xs md:text-sm text-slate-300 mt-0.5">
                    Rate The Stock Solutions and leave your honest review below.
                  </p>
                </div>
              </div>

              {/* Interactive 5-Star Rating Selector */}
              <div className="flex items-center gap-3 self-start md:self-auto bg-[#161E29] border border-slate-700/70 rounded-xl px-4 py-2.5">
                <div
                  className="flex items-center gap-1"
                  onMouseLeave={() => setHoveredRating(0)}
                  role="radiogroup"
                  aria-label="Star Rating"
                >
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const isFilled = starValue <= activeRating;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        role="radio"
                        aria-checked={rating === starValue}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        onMouseEnter={() => setHoveredRating(starValue)}
                        onClick={() => setRating(starValue)}
                        className="p-0.5 transition-transform hover:scale-115 focus:outline-none cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 transition-colors ${
                            isFilled
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-500 hover:text-amber-300'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-slate-200 whitespace-nowrap">
                  <span className="font-mono tabular-nums font-bold text-amber-400">
                    {activeRating}.0
                  </span>{' '}
                  · {RATING_LABELS[activeRating]}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label
                  htmlFor="review-name"
                  className="block text-xs font-medium text-slate-200 mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="review-name"
                  type="text"
                  required
                  placeholder="e.g. Rohit Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="review-role"
                  className="block text-xs font-medium text-slate-200 mb-1.5"
                >
                  Trading Segment (Optional)
                </label>
                <input
                  id="review-role"
                  type="text"
                  placeholder="e.g. F&O / MCX Trader"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="review-city"
                  className="block text-xs font-medium text-slate-200 mb-1.5"
                >
                  City (Optional)
                </label>
                <input
                  id="review-city"
                  type="text"
                  placeholder="e.g. Indore, MP"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors"
                />
              </div>
            </div>

            <div className="mb-4">
              <label
                htmlFor="review-comment"
                className="block text-xs font-medium text-slate-200 mb-1.5"
              >
                Your Review *
              </label>
              <textarea
                id="review-comment"
                rows={3}
                required
                placeholder="Share your feedback about execution speed, brokerage, support, or withdrawals..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#161E29] border border-slate-600/55 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-500/50 text-xs text-rose-200">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-slate-400">
                Your review helps fellow traders make confident platform decisions.
              </p>
              <motion.button
                type="submit"
                whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0 shadow-lg shadow-slate-950/30 cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>Submit Review</span>
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
