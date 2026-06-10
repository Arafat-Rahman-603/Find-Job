'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Users, FileText, Clock, TrendingUp, CheckCircle } from 'lucide-react';
import api from '@/lib/axios';
import { useAuth } from '@/providers/AuthProvider';
import { StatsData, Job, Application } from '@/types';
import { StatusBadge } from '@/components/ui/Badge';
import { DashboardCardSkeleton } from '@/components/ui/Skeleton';
import { staggerContainer, staggerItem } from '@/lib/animations';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<StatsData | null>(null);
  const [myJobs, setMyJobs] = useState<Job[]>([]);
  const [myApps, setMyApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (user?.role === 'admin') {
          const res = await api.get('/users/stats');
          setStats(res.data.data);
        } else if (user?.role === 'recruiter') {
          const res = await api.get('/jobs/my-jobs?limit=5');
          setMyJobs(res.data.data);
        } else if (user?.role === 'jobseeker') {
          const res = await api.get('/applications/my?limit=5');
          setMyApps(res.data.data);
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchData();
  }, [user]);

  if (loading) {
    return (
      <div>
        <div className="mb-8">
          <div className="h-8 w-48 bg-gray-200 dark:bg-surface-800 rounded-lg animate-pulse" />
          <div className="h-4 w-64 bg-gray-200 dark:bg-surface-800 rounded-lg animate-pulse mt-2" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <DashboardCardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white">
          {greeting()}, <span className="gradient-text">{user?.name}</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1 capitalize">
          {user?.role} Dashboard
        </p>
      </div>

      {/* Admin Stats */}
      {user?.role === 'admin' && stats && (
        <motion.div variants={staggerContainer} initial="hidden" animate="visible">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30' },
              { label: 'Total Jobs', value: stats.totalJobs, icon: Briefcase, color: 'text-primary-500 bg-primary-50 dark:bg-primary-950/30' },
              { label: 'Applications', value: stats.totalApplications, icon: FileText, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30' },
              { label: 'Pending Jobs', value: stats.pendingJobs, icon: Clock, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  variants={staggerItem}
                  className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
                      <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{card.value}</p>
                    </div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary-500" /> Job Stats
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Approved', value: stats.approvedJobs, color: 'bg-emerald-500' },
                  { label: 'Pending', value: stats.pendingJobs, color: 'bg-amber-500' },
                  { label: 'Rejected', value: stats.rejectedJobs, color: 'bg-red-500' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                      <span className="text-sm text-gray-600 dark:text-gray-300">{item.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary-500" /> User Roles
              </h3>
              <div className="space-y-3">
                {stats.roleStats.map((r) => (
                  <div key={r._id} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300 capitalize">{r._id}s</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Recruiter Overview */}
      {user?.role === 'recruiter' && (
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Jobs</h3>
          {myJobs.length === 0 ? (
            <p className="text-sm text-gray-500 py-8 text-center">No jobs posted yet</p>
          ) : (
            <div className="space-y-3">
              {myJobs.map((job) => (
                <div key={job._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-surface-800 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{job.title}</p>
                    <p className="text-xs text-gray-500">{job.company}</p>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Job Seeker Overview */}
      {user?.role === 'jobseeker' && (
        <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Recent Applications</h3>
          {myApps.length === 0 ? (
            <p className="text-sm text-gray-500 py-8 text-center">No applications yet</p>
          ) : (
            <div className="space-y-3">
              {myApps.map((app) => {
                const job = app.jobId as Job;
                return (
                  <div key={app._id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-surface-800 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{job?.title || 'Job'}</p>
                      <p className="text-xs text-gray-500">{job?.company || ''} · Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                    <StatusBadge status={app.status} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
