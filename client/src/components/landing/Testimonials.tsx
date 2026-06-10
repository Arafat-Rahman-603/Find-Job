'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Star, Quote } from 'lucide-react';
import { fadeInUp } from '@/lib/animations';

import 'swiper/css';
import 'swiper/css/pagination';

const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'Software Engineer at Google',
    avatar: 'SJ',
    quote: 'FindJob helped me land my dream role at Google within just 3 weeks. The platform is incredibly intuitive and the job matching is spot-on.',
    rating: 5,
    color: 'bg-blue-500',
  },
  {
    name: 'Michael Chen',
    role: 'Product Designer at Spotify',
    avatar: 'MC',
    quote: 'As a designer, I appreciate the attention to detail in this platform. It was easy to showcase my portfolio and connect with amazing companies.',
    rating: 5,
    color: 'bg-emerald-500',
  },
  {
    name: 'Emily Rodriguez',
    role: 'HR Director at TechCorp',
    avatar: 'ER',
    quote: 'We\'ve hired over 50 talented professionals through FindJob. The quality of candidates and the streamlined process is unmatched.',
    rating: 5,
    color: 'bg-purple-500',
  },
  {
    name: 'James Park',
    role: 'Data Analyst at Netflix',
    avatar: 'JP',
    quote: 'The search filters are powerful and saved me hours. I found the exact role I was looking for and the application process was seamless.',
    rating: 5,
    color: 'bg-orange-500',
  },
  {
    name: 'Lisa Thompson',
    role: 'Marketing Manager at Airbnb',
    avatar: 'LT',
    quote: 'FindJob is a game-changer for job hunting. The platform is beautiful, fast, and the notifications kept me updated every step of the way.',
    rating: 5,
    color: 'bg-pink-500',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Hear from professionals who found their perfect career through FindJob
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {TESTIMONIALS.map((testimonial) => (
              <SwiperSlide key={testimonial.name}>
                <div className="h-full p-6 rounded-2xl bg-white dark:bg-surface-900 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-shadow duration-300">
                  <Quote className="w-8 h-8 text-primary-200 dark:text-primary-900 mb-4" />
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className={`w-10 h-10 rounded-xl ${testimonial.color} flex items-center justify-center text-white text-sm font-bold`}>
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
