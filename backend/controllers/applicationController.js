const Application = require('../models/Application');
const Job = require('../models/Job');
const { sendEmail, applicationEmailTemplate } = require('../utils/sendEmail');

// @desc    Apply for a job
// @route   POST /api/applications
// @access  Private (JobSeeker)
const applyForJob = async (req, res, next) => {
  try {
    const { jobId, applicantName, applicantEmail, phone, resume, coverLetter } = req.body;

    // Check if job exists and is approved
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }
    if (job.status !== 'approved') {
      return res.status(400).json({ success: false, message: 'This job is not available for applications' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      applicantId: req.user._id,
    });
    if (existingApplication) {
      return res.status(400).json({ success: false, message: 'You have already applied for this job' });
    }

    const application = await Application.create({
      jobId,
      applicantId: req.user._id,
      applicantName,
      applicantEmail,
      phone,
      resume,
      coverLetter,
    });

    // Send email to recruiter
    try {
      const emailHtml = applicationEmailTemplate({
        applicantName,
        applicantEmail,
        phone,
        resume,
        coverLetter,
        jobTitle: job.title,
        company: job.company,
      });

      await sendEmail({
        to: job.recruiterEmail,
        subject: `New Application: ${applicantName} applied for ${job.title}`,
        html: emailHtml,
      });
    } catch (emailError) {
      console.error('Failed to send email notification:', emailError.message);
      // Don't fail the application if email fails
    }

    res.status(201).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's applications
// @route   GET /api/applications/my
// @access  Private (JobSeeker)
const getMyApplications = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    let query = {};
    if (req.user.role === 'recruiter') {
      const jobs = await Job.find({ recruiterId: req.user._id });
      const jobIds = jobs.map((job) => job._id);
      query = { jobId: { $in: jobIds } };
    } else {
      query = { applicantId: req.user._id };
    }

    const total = await Application.countDocuments(query);
    const applications = await Application.find(query)
      .populate({
        path: 'jobId',
        select: 'title company companyLogo location salary type status recruiterId',
      })
      .populate('applicantId', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: applications,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get applications for a specific job
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter)
const getJobApplications = async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Ensure recruiter owns the job
    if (job.recruiterId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('applicantId', 'name email avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: applications, count: applications.length });
  } catch (error) {
    next(error);
  }
};

// @desc    Update application status
// @route   PATCH /api/applications/:id/status
// @access  Private (Recruiter)
const updateApplicationStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'reviewed', 'reviewing', 'shortlisted', 'rejected', 'hired'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate('jobId');
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Only the Recruiter who posted this job can update the status. Admin cannot.
    if (
      req.user.role !== 'recruiter' ||
      application.jobId.recruiterId.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized. Only the recruiter who posted this job can update the application status.' });
    }

    application.status = status;
    await application.save();

    res.status(200).json({ success: true, data: application });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all applications (Admin)
// @route   GET /api/applications/all
// @access  Private (Admin)
const getAllApplications = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const total = await Application.countDocuments();
    const applications = await Application.find()
      .populate('jobId', 'title company')
      .populate('applicantId', 'name email avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: applications,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  getAllApplications,
};
