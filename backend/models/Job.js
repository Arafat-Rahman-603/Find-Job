const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    company: {
      type: String,
      required: [true, 'Please provide a company name'],
      trim: true,
    },
    companyLogo: {
      type: String,
      default: '',
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    salary: {
      type: String,
      required: [true, 'Please provide salary information'],
    },
    type: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'],
      default: 'Full-time',
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
      enum: [
        'Technology',
        'Design',
        'Marketing',
        'Finance',
        'Healthcare',
        'Education',
        'Engineering',
        'Sales',
        'Other',
      ],
    },
    description: {
      type: String,
      required: [true, 'Please provide a job description'],
    },
    requirements: {
      type: [String],
      default: [],
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    recruiterEmail: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

jobSchema.index({ title: 'text', company: 'text', location: 'text', description: 'text' });
jobSchema.index({ status: 1, category: 1, type: 1 });

module.exports = mongoose.model('Job', jobSchema);
