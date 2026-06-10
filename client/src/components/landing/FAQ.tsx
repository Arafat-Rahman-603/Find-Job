'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

const FAQS = [
  {
    q: 'How do I create an account on FindJob?',
    a: 'Simply click "Get Started" and sign up with your email. Choose your role — Job Seeker or Recruiter — and complete your profile. It takes less than 2 minutes!',
  },
  {
    q: 'Is FindJob free for Job Seekers?',
    a: 'Yes! Job Seekers can create an account, browse jobs, save favorites, and submit applications completely free of charge.',
  },
  {
    q: 'How does the job posting approval process work?',
    a: 'When a Recruiter posts a job, it enters a "Pending" state. Our Admin team reviews each listing for quality and accuracy before approving it to appear publicly.',
  },
  {
    q: 'Can I upload my resume?',
    a: 'Yes, you can either provide a link to your resume (Google Drive, Dropbox, etc.) or upload it directly when applying for a job.',
  },
  {
    q: 'How will I know if a recruiter viewed my application?',
    a: 'You can track your application status in your dashboard. Recruiters can mark applications as Reviewed, Shortlisted, or Rejected, and you\'ll see the updates in real-time.',
  },
  {
    q: 'Can I save jobs and apply later?',
    a: 'Absolutely! Click the bookmark icon on any job listing to save it to your favorites. Access your saved jobs anytime from your dashboard.',
  },
];

function FAQItem({ faq, isOpen, onClick }: { faq: typeof FAQS[0]; isOpen: boolean; onClick: () => void }) {
  return (
    <motion.div
      variants={staggerItem}
      className="border border-gray-100 dark:border-gray-800 rounded-2xl overflow-hidden"
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 dark:hover:bg-surface-800/50 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-900 dark:text-white pr-4">{faq.q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-28 bg-gray-50/50 dark:bg-surface-900/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={staggerItem} className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400">
              Everything you need to know about FindJob
            </p>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
