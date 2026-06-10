export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'recruiter' | 'jobseeker';
  avatar: string;
  savedJobs: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'recruiter' | 'jobseeker';
  avatar: string;
  token: string;
}

export interface Job {
  _id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Internship';
  category: string;
  description: string;
  requirements: string[];
  recruiterId: User | string;
  recruiterEmail: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  _id: string;
  jobId: Job | string;
  applicantId: User | string;
  applicantName: string;
  applicantEmail: string;
  phone: string;
  resume: string;
  coverLetter: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  pagination?: Pagination;
}

export interface StatsData {
  totalUsers: number;
  totalJobs: number;
  totalApplications: number;
  pendingJobs: number;
  approvedJobs: number;
  rejectedJobs: number;
  roleStats: { _id: string; count: number }[];
  recentApplications: Application[];
}
