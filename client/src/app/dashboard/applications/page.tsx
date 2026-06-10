'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FileText, Eye } from 'lucide-react';
import api from '@/lib/axios';
import { Application, Job, Pagination as PaginationType } from '@/types';
import { useAuth } from '@/providers/AuthProvider';
import { StatusBadge } from '@/components/ui/Badge';
import Pagination from '@/components/ui/Pagination';
import Modal from '@/components/ui/Modal';
import { TableRowSkeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

export default function DashboardApplicationsPage() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [pagination, setPagination] = useState<PaginationType>({ page: 1, limit: 10, total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  const fetchApplications = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      let endpoint = '/applications/my';
      if (user?.role === 'admin') endpoint = '/applications/all';

      const res = await api.get(`${endpoint}?page=${page}&limit=10`);
      setApplications(res.data.data);
      setPagination(res.data.pagination || { page: 1, limit: 10, total: 0, pages: 0 });
    } catch {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  }, [user?.role]);

  useEffect(() => {
    if (user) fetchApplications();
  }, [user, fetchApplications]);

  const updateStatus = async (appId: string, status: string) => {
    try {
      await api.patch(`/applications/${appId}/status`, { status });
      toast.success(`Status updated to ${status}`);
      fetchApplications(pagination.page);
      setSelectedApp(null);
    } catch {
      toast.error('Failed to update');
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {user?.role === 'jobseeker' ? 'My Applications' : 'Applications'}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{pagination.total} applications</p>
      </div>

      <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-800">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">
                  {user?.role === 'jobseeker' ? 'Job' : 'Applicant'}
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden sm:table-cell">
                  {user?.role === 'jobseeker' ? 'Company' : 'Email'}
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase hidden md:table-cell">Date</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => <TableRowSkeleton key={i} cols={5} />)
              ) : applications.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <FileText className="w-12 h-12 text-gray-200 dark:text-gray-700 mx-auto mb-3" />
                    <p className="text-sm text-gray-500">No applications yet</p>
                  </td>
                </tr>
              ) : (
                applications.map((app) => {
                  const job = app.jobId as Job;
                  return (
                    <motion.tr
                      key={app._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-surface-800/50 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {user?.role === 'jobseeker' ? (job?.title || 'Job') : app.applicantName}
                        </p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell text-sm text-gray-500">
                        {user?.role === 'jobseeker' ? (job?.company || '') : app.applicantEmail}
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell text-sm text-gray-500">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3"><StatusBadge status={app.status} /></td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-950/30 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination currentPage={pagination.page} totalPages={pagination.pages} onPageChange={fetchApplications} />

      {/* Detail Modal */}
      <Modal isOpen={!!selectedApp} onClose={() => setSelectedApp(null)} title="Application Details" size="lg">
        {selectedApp && (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Name</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedApp.applicantName}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Email</p>
                <p className="text-sm text-gray-900 dark:text-white">{selectedApp.applicantEmail}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Phone</p>
                <p className="text-sm text-gray-900 dark:text-white">{selectedApp.phone}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-1">Resume</p>
                <a href={selectedApp.resume} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-500 hover:underline break-all">
                  View Resume
                </a>
              </div>
            </div>
            {selectedApp.coverLetter && (
              <div>
                <p className="text-xs text-gray-400 mb-1">Cover Letter</p>
                <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap bg-gray-50 dark:bg-surface-800 p-4 rounded-xl">
                  {selectedApp.coverLetter}
                </p>
              </div>
            )}
            {user?.role === 'recruiter' && (
              <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
                <p className="text-xs text-gray-400 mb-2">Update Status</p>
                <div className="flex flex-wrap gap-2">
                  {['pending', 'reviewing', 'shortlisted', 'rejected', 'hired'].map((status) => (
                    <button
                      key={status}
                      onClick={() => updateStatus(selectedApp._id, status)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                        selectedApp.status === status
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 dark:bg-surface-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-surface-850'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
