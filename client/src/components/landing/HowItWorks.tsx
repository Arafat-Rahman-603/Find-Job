'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Search, Send } from 'lucide-react';
import { staggerContainer, staggerItem } from '@/lib/animations';

const STEPS = [
  {
    icon: UserPlus,
    title: 'Create Account',
    description: 'Sign up for free as a Job Seeker or Recruiter and set up your professional profile.',
    color: 'bg-blue-500',
    lightBg: 'bg-blue-50 dark:bg-blue-950/30',
  },
  {
    icon: Search,
    title: 'Find Jobs',
    description: 'Browse thousands of opportunities. Filter by category, location, type, and salary range.',
    color: 'bg-primary-500',
    lightBg: 'bg-primary-50 dark:bg-primary-950/30',
  },
  {
    icon: Send,
    title: 'Apply & Connect',
    description: 'Submit your application with a single click. Track your status in real-time.',
    color: 'bg-accent-500',
    lightBg: 'bg-pink-50 dark:bg-pink-950/30',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 lg:py-28 bg-gray-50/50 dark:bg-surface-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={staggerItem} className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Land your dream job in three simple steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-blue-200 via-primary-200 to-pink-200 dark:from-blue-800 dark:via-primary-800 dark:to-pink-800" />

            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  variants={staggerItem}
                  className="relative text-center"
                >
                  <div className="relative inline-flex mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${step.lightBg} flex items-center justify-center`}>
                      <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white dark:bg-surface-900 border-2 border-gray-100 dark:border-gray-700 flex items-center justify-center text-xs font-bold text-gray-500">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
