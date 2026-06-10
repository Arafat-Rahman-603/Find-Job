'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { staggerContainer, staggerItem } from '@/lib/animations';

const CATEGORIES = [
  { name: 'Technology', icon: '💻', count: '2,840', color: 'from-blue-500/10 to-indigo-500/10 dark:from-blue-500/5 dark:to-indigo-500/5', border: 'hover:border-blue-300 dark:hover:border-blue-800' },
  { name: 'Design', icon: '🎨', count: '1,420', color: 'from-pink-500/10 to-rose-500/10 dark:from-pink-500/5 dark:to-rose-500/5', border: 'hover:border-pink-300 dark:hover:border-pink-800' },
  { name: 'Marketing', icon: '📢', count: '980', color: 'from-orange-500/10 to-amber-500/10 dark:from-orange-500/5 dark:to-amber-500/5', border: 'hover:border-orange-300 dark:hover:border-orange-800' },
  { name: 'Finance', icon: '💰', count: '1,650', color: 'from-emerald-500/10 to-green-500/10 dark:from-emerald-500/5 dark:to-green-500/5', border: 'hover:border-emerald-300 dark:hover:border-emerald-800' },
  { name: 'Healthcare', icon: '🏥', count: '750', color: 'from-red-500/10 to-rose-500/10 dark:from-red-500/5 dark:to-rose-500/5', border: 'hover:border-red-300 dark:hover:border-red-800' },
  { name: 'Education', icon: '📚', count: '620', color: 'from-purple-500/10 to-violet-500/10 dark:from-purple-500/5 dark:to-violet-500/5', border: 'hover:border-purple-300 dark:hover:border-purple-800' },
  { name: 'Engineering', icon: '⚙️', count: '2,100', color: 'from-cyan-500/10 to-teal-500/10 dark:from-cyan-500/5 dark:to-teal-500/5', border: 'hover:border-cyan-300 dark:hover:border-cyan-800' },
  { name: 'Sales', icon: '📊', count: '1,350', color: 'from-yellow-500/10 to-orange-500/10 dark:from-yellow-500/5 dark:to-orange-500/5', border: 'hover:border-yellow-300 dark:hover:border-yellow-800' },
];

export default function Categories() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.div variants={staggerItem} className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Find the perfect role in your preferred industry
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <motion.div key={cat.name} variants={staggerItem}>
                <Link href={`/jobs?category=${cat.name}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`relative p-6 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gradient-to-br ${cat.color} ${cat.border} transition-all duration-300 group cursor-pointer overflow-hidden`}
                  >
                    <span className="text-3xl mb-3 block">{cat.icon}</span>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">{cat.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{cat.count} jobs</p>
                    <ArrowRight className="w-4 h-4 text-gray-300 dark:text-gray-600 absolute bottom-6 right-6 group-hover:text-primary-500 group-hover:translate-x-1 transition-all" />
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
