'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { fadeInUp } from '@/lib/animations';

import 'swiper/css';

const COMPANIES = [
  { name: 'Google', logo: '🔵' },
  { name: 'Microsoft', logo: '🟦' },
  { name: 'Apple', logo: '🍎' },
  { name: 'Amazon', logo: '📦' },
  { name: 'Meta', logo: '🔷' },
  { name: 'Netflix', logo: '🎬' },
  { name: 'Tesla', logo: '⚡' },
  { name: 'Spotify', logo: '🎵' },
  { name: 'Uber', logo: '🚗' },
  { name: 'Airbnb', logo: '🏠' },
];

export default function TopCompanies() {
  return (
    <section className="py-16 bg-gray-50/50 dark:bg-surface-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            Trusted by <span className="gradient-text">Top Companies</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400">
            Join thousands of professionals working at the world&apos;s best companies
          </p>
        </motion.div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={32}
          slidesPerView={2}
          loop
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          breakpoints={{
            480: { slidesPerView: 3 },
            640: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
        >
          {COMPANIES.map((company) => (
            <SwiperSlide key={company.name}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex flex-col items-center gap-3 py-6 px-4 rounded-2xl hover:bg-white dark:hover:bg-surface-800 transition-all duration-300 cursor-pointer group"
              >
                <span className="text-4xl grayscale group-hover:grayscale-0 transition-all duration-300">
                  {company.logo}
                </span>
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {company.name}
                </span>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
