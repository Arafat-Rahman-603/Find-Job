'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Filter, Bookmark, BookmarkCheck, X } from 'lucide-react';
import api from '@/lib/axios';
import { Job, Pagination as PaginationType } from '@/types';
import { JOB_CATEGORIES, JOB_TYPES } from '@/lib/constants';
import { useAuth } from '@/providers/AuthProvider';
import { staggerContainer, staggerItem } from '@/lib/animations';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Pagination from '@/components/ui/Pagination';
import { JobCardSkeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [pagination, setPagination] = useState<PaginationType>({ page: 1, limit: 12, total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const { user } = useAuth();

  const fetchJobs = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('page', String(page));
      params.set('limit', '12');
      if (search) params.set('search', search);
      if (category) params.set('category', category);
      if (type) params.set('type', type);
      if (location) params.set('location', location);

      const res = await api.get(`/jobs?${params.toString()}`);
      setJobs(res.data.data);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  }, [search, category, type, location]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    if (user && user.savedJobs) {
      setSavedJobs(user.savedJobs.map((j: unknown) => typeof j === 'string' ? j : (j as { _id: string })._id));
    }
  }, [user]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchJobs(1);
  };

  const toggleSave = async (jobId: string) => {
    if (!user) {
      toast.error('Please login to save jobs');
      return;
    }
    try {
      const res = await api.post(`/users/saved-jobs/${jobId}`);
      if (res.data.saved) {
        setSavedJobs((prev) => [...prev, jobId]);
        toast.success('Job saved!');
      } else {
        setSavedJobs((prev) => prev.filter((id) => id !== jobId));
        toast.success('Job unsaved');
      }
    } catch {
      toast.error('Failed to save job');
    }
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setType('');
    setLocation('');
  };

  const hasFilters = search || category || type || location;

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 lg:pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white">
              Browse <span className="gradient-text">Jobs</span>
            </h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              {pagination.total} jobs available
            </p>
          </div>

          {/* Search + Filters */}
          <div className="mb-8 space-y-4">
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-900">
                <Search className="w-5 h-5 text-gray-400 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search jobs..."
                  className="w-full bg-transparent text-sm text-gray-900 dark:text-white placeholder:text-gray-400 outline-none"
                />
              </div>
              <Button type="submit" size="md">Search</Button>
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className={`p-3 rounded-xl border transition-colors ${
                  showFilters
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-950/30 text-primary-500'
                    : 'border-gray-200 dark:border-gray-700 text-gray-500 hover:bg-gray-50 dark:hover:bg-surface-800'
                }`}
              >
                <Filter className="w-5 h-5" />
              </button>
            </form>

            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="flex flex-wrap gap-3 p-4 rounded-xl bg-gray-50 dark:bg-surface-900 border border-gray-100 dark:border-gray-800"
              >
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-surface-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 outline-none"
                >
                  <option value="">All Categories</option>
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="px-4 py-2.5 rounded-lg text-sm bg-white dark:bg-surface-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 outline-none"
                >
                  <option value="">All Types</option>
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white dark:bg-surface-800 border border-gray-200 dark:border-gray-700">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Location..."
                    className="bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none w-32"
                  />
                </div>
                {hasFilters && (
                  <button
                    onClick={clearFilters}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                  >
                    <X className="w-4 h-4" /> Clear
                  </button>
                )}
              </motion.div>
            )}
          </div>

          {/* Jobs Grid */}
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <JobCardSkeleton key={i} />
              ))}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-5xl mb-4">🔍</p>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">No jobs found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or filters</p>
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
                  <div className="h-full rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-300 group flex flex-col">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center shrink-0 text-lg">
                          💼
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors truncate text-sm">
                            {job.title}
                          </h3>
                          <p className="text-xs text-gray-500 truncate">{job.company}</p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => { e.preventDefault(); toggleSave(job._id); }}
                        className="p-1.5 rounded-lg text-gray-300 hover:text-primary-500 transition-colors shrink-0"
                      >
                        {savedJobs.includes(job._id) ? (
                          <BookmarkCheck className="w-4 h-4 text-primary-500 fill-primary-500" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      <Badge variant="purple" size="sm">{job.type}</Badge>
                      <Badge size="sm">{job.category}</Badge>
                    </div>

                    <div className="space-y-1.5 mb-auto">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>{job.salary}</span>
                      </div>
                    </div>

                    <Link
                      href={`/jobs/${job._id}`}
                      className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-primary-500 bg-primary-50 dark:bg-primary-950/30 hover:bg-primary-500 hover:text-white transition-all duration-300"
                    >
                      View Details
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.pages}
            onPageChange={(page) => fetchJobs(page)}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen pt-20 lg:pt-24 pb-16 flex items-center justify-center bg-white dark:bg-surface-950">
        <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <JobsPageContent />
    </Suspense>
  );
}
