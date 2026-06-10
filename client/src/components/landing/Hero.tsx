'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-400/5 dark:from-surface-950 dark:via-surface-950 dark:to-primary-950/30" />
      <div className="absolute inset-0 dot-pattern opacity-40" />

      {/* Floating shapes */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 right-[15%] w-72 h-72 rounded-full bg-primary-500/10 dark:bg-primary-500/5 blur-3xl"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 left-[10%] w-96 h-96 rounded-full bg-accent-500/10 dark:bg-accent-500/5 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={staggerItem} className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-950/50 border border-primary-100 dark:border-primary-900/50">
              <Sparkles className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                #1 Job Platform for Professionals
              </span>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItem}
            className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-[1.1]"
          >
            Find Your Dream Job,{' '}
            <span className="gradient-text">Faster Than Ever</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={staggerItem}
            className="mt-6 text-lg sm:text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Connect with top companies, discover exciting opportunities, and take the
            next step in your career journey. Your perfect job is just a search away.
          </motion.p>

          {/* Search */}
          <motion.div
            variants={staggerItem}
            className="mt-10 max-w-2xl mx-auto"
          >
            <div className="glass-card rounded-2xl p-2 flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-surface-900">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Job title, keyword, or company..."
                  className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
                />
              </div>
              <div className="flex-1 sm:max-w-[200px] flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-surface-900">
                <MapPin className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Location..."
                  className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
                />
              </div>
              <Link
                href="/jobs"
                className="px-8 py-3.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-semibold text-sm shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Search
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Tags */}
          <motion.div variants={staggerItem} className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="text-sm text-gray-400 mr-1">Popular:</span>
            {['React Developer', 'UI/UX Designer', 'Data Scientist', 'Product Manager', 'DevOps'].map((tag) => (
              <Link
                key={tag}
                href={`/jobs?search=${encodeURIComponent(tag)}`}
                className="px-3 py-1 rounded-full text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-surface-800 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-950/50 dark:hover:text-primary-400 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerItem}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto"
          >
            {[
              { value: '12K+', label: 'Active Jobs' },
              { value: '8K+', label: 'Companies' },
              { value: '50K+', label: 'Job Seekers' },
              { value: '95%', label: 'Success Rate' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl lg:text-3xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
