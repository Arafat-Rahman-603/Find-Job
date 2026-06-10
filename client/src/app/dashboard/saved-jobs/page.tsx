'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, MapPin, DollarSign, Trash2 } from 'lucide-react';
import api from '@/lib/axios';
import { Job } from '@/types';
import Badge from '@/components/ui/Badge';
import { JobCardSkeleton } from '@/components/ui/Skeleton';
import { staggerContainer, staggerItem } from '@/lib/animations';
import toast from 'react-hot-toast';

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSavedJobs = async () => {
      try {
        const res = await api.get('/users/saved-jobs');
        setJobs(res.data.data);
      } catch {
        toast.error('Failed to load saved jobs');
      } finally {
        setLoading(false);
      }
    };
    fetchSavedJobs();
  }, []);

  const unsaveJob = async (jobId: string) => {
    try {
      await api.post(`/users/saved-jobs/${jobId}`);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
      toast.success('Job removed from saved');
    } catch {
      toast.error('Failed to unsave');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Heart className="w-6 h-6 text-primary-500" /> Saved Jobs
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{jobs.length} saved jobs</p>
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => <JobCardSkeleton key={i} />)}
        </div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-gray-200 dark:text-gray-700 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No saved jobs</h3>
          <p className="text-gray-500 mt-2">Browse jobs and save your favorites for later</p>
          <Link href="/jobs" className="inline-block mt-4 text-sm text-primary-500 hover:underline">
            Browse Jobs →
          </Link>
        </div>
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {jobs.map((job) => (
            <motion.div key={job._id} variants={staggerItem}>
              <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center text-lg">💼</div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors">{job.title}</h3>
                      <p className="text-xs text-gray-500">{job.company}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => unsaveJob(job._id)}
                    className="p-1.5 rounded-lg text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <Badge variant="purple" size="sm">{job.type}</Badge>
                  <Badge size="sm">{job.category}</Badge>
                </div>
                <div className="space-y-1.5 mb-5">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3.5 h-3.5" /><span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <DollarSign className="w-3.5 h-3.5" /><span>{job.salary}</span>
                  </div>
                </div>
                <Link
                  href={`/jobs/${job._id}`}
                  className="flex items-center justify-center w-full py-2.5 rounded-xl text-sm font-semibold text-primary-500 bg-primary-50 dark:bg-primary-950/30 hover:bg-primary-500 hover:text-white transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
