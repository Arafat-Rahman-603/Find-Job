'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { ArrowLeft } from 'lucide-react';
import api from '@/lib/axios';
import { Job } from '@/types';
import { JOB_CATEGORIES, JOB_TYPES } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Skeleton from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

interface JobFormData {
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  salary: string;
  type: string;
  category: string;
  description: string;
  requirements: string;
}

export default function EditJobPage() {
  const { id } = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const { register, handleSubmit, formState: { errors }, setValue } = useForm<JobFormData>();

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await api.get(`/jobs/${id}`);
        const job: Job = res.data.data;
        setValue('title', job.title);
        setValue('company', job.company);
        setValue('companyLogo', job.companyLogo || '');
        setValue('location', job.location);
        setValue('salary', job.salary);
        setValue('type', job.type);
        setValue('category', job.category);
        setValue('description', job.description);
        setValue('requirements', (job.requirements || []).join('\n'));
      } catch {
        toast.error('Job not found');
        router.push('/dashboard/jobs');
      } finally {
        setFetching(false);
      }
    };
    if (id) fetchJob();
  }, [id, setValue, router]);

  const onSubmit = async (data: JobFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        requirements: data.requirements.split('\n').map((r) => r.trim()).filter(Boolean),
      };
      await api.put(`/jobs/${id}`, payload);
      toast.success('Job updated! Status reset to pending for review.');
      router.push('/dashboard/jobs');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Failed to update');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="max-w-3xl space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl">
      <Link
        href="/dashboard/jobs"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Edit Job</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Updated jobs will be re-submitted for admin review.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 space-y-5">
            <Input label="Job Title *" {...register('title', { required: 'Required' })} error={errors.title?.message} />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Company *" {...register('company', { required: 'Required' })} error={errors.company?.message} />
              <Input label="Company Logo URL" {...register('companyLogo')} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input label="Location *" {...register('location', { required: 'Required' })} error={errors.location?.message} />
              <Input label="Salary *" {...register('salary', { required: 'Required' })} error={errors.salary?.message} />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select label="Type *" options={JOB_TYPES.map((t) => ({ value: t, label: t }))} {...register('type', { required: 'Required' })} error={errors.type?.message} />
              <Select label="Category *" options={JOB_CATEGORIES.map((c) => ({ value: c, label: c }))} {...register('category', { required: 'Required' })} error={errors.category?.message} />
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description *</label>
              <textarea
                rows={6}
                {...register('description', { required: 'Required' })}
                className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-surface-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all resize-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Requirements</label>
              <textarea
                rows={4}
                {...register('requirements')}
                className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-surface-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all resize-none"
              />
              <p className="mt-1.5 text-xs text-gray-400">One per line</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="submit" isLoading={loading} size="lg">Update Job</Button>
            <Link href="/dashboard/jobs"><Button type="button" variant="ghost" size="lg">Cancel</Button></Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
