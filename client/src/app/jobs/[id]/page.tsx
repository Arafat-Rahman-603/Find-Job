'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { MapPin, DollarSign, Clock, Briefcase, ArrowLeft, Bookmark, BookmarkCheck, Share2, CheckCircle2 } from 'lucide-react';
import api from '@/lib/axios';
import { Job } from '@/types';
import { useAuth } from '@/providers/AuthProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Skeleton from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

export default function JobDetailPage() {
  const { id } = useParams();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data.data);
      } catch {
        toast.error('Failed to load job');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchJob();
  }, [id]);

  useEffect(() => {
    if (user && user.savedJobs && job) {
      setIsSaved(user.savedJobs.some((j: unknown) => (typeof j === 'string' ? j : (j as { _id: string })._id) === job._id));
    }
  }, [user, job]);

  const toggleSave = async () => {
    if (!user) { toast.error('Please login'); return; }
    try {
      const res = await api.post(`/users/saved-jobs/${job!._id}`);
      setIsSaved(res.data.saved);
      toast.success(res.data.saved ? 'Job saved!' : 'Job unsaved');
    } catch { toast.error('Failed'); }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </main>
      </>
    );
  }

  if (!job) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-5xl mb-4">😕</p>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Job Not Found</h2>
            <Link href="/jobs" className="text-primary-500 mt-4 inline-block">Browse all jobs</Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 lg:pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Jobs
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {/* Header Card */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 lg:p-8 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center text-2xl shrink-0">
                    💼
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
                    <p className="text-gray-500 mt-1">{job.company}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <Badge variant="purple">{job.type}</Badge>
                      <Badge>{job.category}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={toggleSave} className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-surface-800 transition-colors">
                    {isSaved ? <BookmarkCheck className="w-5 h-5 text-primary-500 fill-primary-500" /> : <Bookmark className="w-5 h-5 text-gray-400" />}
                  </button>
                  <button className="p-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-surface-800 transition-colors">
                    <Share2 className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-400">Location</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{job.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <DollarSign className="w-4 h-4 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-400">Salary</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{job.salary}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-400">Type</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{job.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-primary-500" />
                  <div>
                    <p className="text-xs text-gray-400">Posted</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 lg:p-8 mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Job Description</h2>
              <div className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </div>

              {job.requirements && job.requirements.length > 0 && (
                <>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-8 mb-4">Requirements</h3>
                  <ul className="space-y-2">
                    {job.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* Apply */}
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 lg:p-8 text-center">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Interested in this position?</h2>
              <p className="text-sm text-gray-500 mb-6">Submit your application and take the next step in your career.</p>
              <Link href={`/jobs/${job._id}/apply`}>
                <Button size="lg">Apply Now</Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
