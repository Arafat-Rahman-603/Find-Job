export const JOB_CATEGORIES = [
  'Technology',
  'Design',
  'Marketing',
  'Finance',
  'Healthcare',
  'Education',
  'Engineering',
  'Sales',
  'Other',
] as const;

export const JOB_TYPES = [
  'Full-time',
  'Part-time',
  'Contract',
  'Remote',
  'Internship',
] as const;

export const APPLICATION_STATUSES = [
  'pending',
  'reviewed',
  'shortlisted',
  'rejected',
] as const;

export const JOB_STATUSES = [
  'pending',
  'approved',
  'rejected',
] as const;

export const CATEGORY_ICONS: Record<string, string> = {
  Technology: '💻',
  Design: '🎨',
  Marketing: '📢',
  Finance: '💰',
  Healthcare: '🏥',
  Education: '📚',
  Engineering: '⚙️',
  Sales: '📊',
  Other: '🔧',
};
