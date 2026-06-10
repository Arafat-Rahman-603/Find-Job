'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { ArrowLeft } from 'lucide-react';
import api from '@/lib/axios';
import { JOB_CATEGORIES, JOB_TYPES } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import toast from 'react-hot-toast';
import Link from 'next/link';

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

export default function NewJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<JobFormData>();

  const onSubmit = async (data: JobFormData) => {
    setLoading(true);
    try {
      const payload = {
        ...data,
        requirements: data.requirements
          .split('\n')
          .map((r) => r.trim())
          .filter(Boolean),
      };
      await api.post('/jobs', payload);
      toast.success('Job posted! Awaiting admin approval.');
      router.push('/dashboard/jobs');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <Link
        href="/dashboard/jobs"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-500 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Jobs
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Post a New Job</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Fill in the details below. Your job will be reviewed by an admin before going live.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Basic Info</h2>
            <Input
              label="Job Title *"
              placeholder="e.g. Senior React Developer"
              {...register('title', { required: 'Title is required' })}
              error={errors.title?.message}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Company Name *"
                placeholder="e.g. TechCorp"
                {...register('company', { required: 'Company is required' })}
                error={errors.company?.message}
              />
              <Input
                label="Company Logo URL"
                placeholder="https://..."
                {...register('companyLogo')}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Location *"
                placeholder="e.g. San Francisco, CA"
                {...register('location', { required: 'Location is required' })}
                error={errors.location?.message}
              />
              <Input
                label="Salary *"
                placeholder="e.g. $120K - $160K"
                {...register('salary', { required: 'Salary is required' })}
                error={errors.salary?.message}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Job Type *"
                options={JOB_TYPES.map((t) => ({ value: t, label: t }))}
                {...register('type', { required: 'Type is required' })}
                error={errors.type?.message}
              />
              <Select
                label="Category *"
                options={JOB_CATEGORIES.map((c) => ({ value: c, label: c }))}
                {...register('category', { required: 'Category is required' })}
                error={errors.category?.message}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-surface-900 p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Details</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description *</label>
              <textarea
                rows={6}
                placeholder="Describe the role, responsibilities, and what makes this opportunity great..."
                {...register('description', { required: 'Description is required' })}
                className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-surface-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all resize-none"
              />
              {errors.description && <p className="mt-1.5 text-xs text-red-500">{errors.description.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Requirements</label>
              <textarea
                rows={4}
                placeholder="One requirement per line, e.g.&#10;5+ years of React experience&#10;Strong TypeScript skills&#10;Experience with REST APIs"
                {...register('requirements')}
                className="w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-surface-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/40 focus:border-primary-500 transition-all resize-none"
              />
              <p className="mt-1.5 text-xs text-gray-400">Enter one requirement per line</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="submit" isLoading={loading} size="lg">
              Post Job
            </Button>
            <Link href="/dashboard/jobs">
              <Button type="button" variant="ghost" size="lg">Cancel</Button>
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
