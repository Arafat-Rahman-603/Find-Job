'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import api from '@/lib/axios';
import { Job } from '@/types';
import { useAuth } from '@/providers/AuthProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import toast from 'react-hot-toast';

interface ApplyFormData {
  applicantName: string;
  applicantEmail: string;
  phone: string;
  resume: string;
  coverLetter: string;
}

export default function ApplyPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<ApplyFormData>();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        setJob(res.data.data);
      } catch {
        toast.error('Job not found');
      }
    };
    if (id) fetchJob();
  }, [id]);

  useEffect(() => {
    if (user) {
      setValue('applicantName', user.name);
      setValue('applicantEmail', user.email);
    }
  }, [user, setValue]);

  const onSubmit = async (data: ApplyFormData) => {
    if (!user) {
      toast.error('Please login to apply');
      router.push('/login');
      return;
    }
    setLoading(true);
    try {
      await api.post('/applications', { ...data, jobId: id });
      toast.success('Application submitted successfully! 🎉');
      router.push('/dashboard/applications');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20 lg:pt-24 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Link
            href={`/jobs/${id}`}
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Job
          </Link>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            {job && (
              <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-primary-50 dark:bg-primary-950/20 p-5 mb-6">
                <p className="text-sm text-gray-500 dark:text-gray-400">Applying for</p>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">{job.title}</h2>
                <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
              </div>
            )}

            <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 lg:p-8">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Submit Your Application</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Fill in your details below. All fields marked are required.</p>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <Input
                  label="Full Name *"
                  placeholder="John Doe"
                  {...register('applicantName', { required: 'Name is required' })}
                  error={errors.applicantName?.message}
                />
                <Input
                  label="Email Address *"
                  type="email"
                  placeholder="you@example.com"
                  {...register('applicantEmail', {
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                  })}
                  error={errors.applicantEmail?.message}
                />
                <Input
                  label="Phone Number *"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  {...register('phone', { required: 'Phone is required' })}
                  error={errors.phone?.message}
                />
                <Input
                  label="Resume URL *"
                  placeholder="https://drive.google.com/your-resume"
                  {...register('resume', { required: 'Resume URL is required' })}
                  error={errors.resume?.message}
                  helperText="Provide a link to your resume (Google Drive, Dropbox, etc.)"
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Cover Letter
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us why you're a great fit for this position..."
                    {...register('coverLetter')}
                    className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-surface-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all resize-none"
                  />
                </div>

                <Button type="submit" isLoading={loading} fullWidth size="lg" icon={<Send className="w-4 h-4" />}>
                  Submit Application
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
