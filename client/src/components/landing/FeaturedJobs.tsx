'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { MapPin, Clock, DollarSign, ArrowRight, Bookmark } from 'lucide-react';
import { fadeInUp } from '@/lib/animations';
import Badge from '@/components/ui/Badge';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const FEATURED_JOBS = [
  { _id: '1', title: 'Senior React Developer', company: 'TechCorp', location: 'San Francisco, CA', salary: '$120K - $160K', type: 'Full-time', category: 'Technology', companyLogo: '💻' },
  { _id: '2', title: 'UI/UX Designer', company: 'DesignHub', location: 'Remote', salary: '$90K - $130K', type: 'Remote', category: 'Design', companyLogo: '🎨' },
  { _id: '3', title: 'Product Manager', company: 'InnovateCo', location: 'New York, NY', salary: '$130K - $170K', type: 'Full-time', category: 'Technology', companyLogo: '🚀' },
  { _id: '4', title: 'Data Scientist', company: 'DataFlow', location: 'Austin, TX', salary: '$110K - $150K', type: 'Full-time', category: 'Technology', companyLogo: '📊' },
  { _id: '5', title: 'Marketing Lead', company: 'GrowthLab', location: 'Chicago, IL', salary: '$85K - $120K', type: 'Full-time', category: 'Marketing', companyLogo: '📢' },
  { _id: '6', title: 'DevOps Engineer', company: 'CloudScale', location: 'Remote', salary: '$125K - $165K', type: 'Remote', category: 'Engineering', companyLogo: '☁️' },
];

export default function FeaturedJobs() {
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
            Featured <span className="gradient-text">Job Openings</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Explore our hand-picked selection of top job opportunities from leading companies
          </p>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14 featured-swiper"
          >
            {FEATURED_JOBS.map((job) => (
              <SwiperSlide key={job._id}>
                <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 group h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-surface-800 flex items-center justify-center text-2xl">
                        {job.companyLogo}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-500">{job.company}</p>
                      </div>
                    </div>
                    <button className="p-2 rounded-lg text-gray-300 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/50 transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="purple" size="sm">{job.type}</Badge>
                    <Badge size="sm">{job.category}</Badge>
                  </div>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>{job.salary}</span>
                    </div>
                  </div>

                  <Link
                    href="/jobs"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-primary-500 bg-primary-50 dark:bg-primary-950/30 hover:bg-primary-500 hover:text-white transition-all duration-300"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
