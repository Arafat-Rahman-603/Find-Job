const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Admin)
const getUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    const query = {};
    if (req.query.role) query.role = req.query.role;
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { email: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const total = await User.countDocuments(query);
    const users = await User.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit);

    res.status(200).json({
      success: true,
      data: users,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change user role
// @route   PATCH /api/users/:id/role
// @access  Private (Admin)
const changeUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    const validRoles = ['admin', 'recruiter', 'jobseeker'];

    if (!validRoles.includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Prevent changing own role
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot change your own role' });
    }

    user.role = role;
    await user.save();

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private (Admin)
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({ success: false, message: 'Cannot delete your own account' });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get platform statistics
// @route   GET /api/users/stats
// @access  Private (Admin)
const getStats = async (req, res, next) => {
  try {
    const [totalUsers, totalJobs, totalApplications, pendingJobs, approvedJobs, rejectedJobs] =
      await Promise.all([
        User.countDocuments(),
        Job.countDocuments(),
        Application.countDocuments(),
        Job.countDocuments({ status: 'pending' }),
        Job.countDocuments({ status: 'approved' }),
        Job.countDocuments({ status: 'rejected' }),
      ]);

    const roleStats = await User.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);

    const recentApplications = await Application.find()
      .populate('jobId', 'title company')
      .populate('applicantId', 'name email avatar')
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalJobs,
        totalApplications,
        pendingJobs,
        approvedJobs,
        rejectedJobs,
        roleStats,
        recentApplications,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get saved jobs
// @route   GET /api/users/saved-jobs
// @access  Private (JobSeeker)
const getSavedJobs = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedJobs',
      match: { status: 'approved' },
      populate: { path: 'recruiterId', select: 'name email avatar' },
    });

    res.status(200).json({ success: true, data: user.savedJobs });
  } catch (error) {
    next(error);
  }
};

// @desc    Save/unsave a job
// @route   POST /api/users/saved-jobs/:jobId
// @access  Private (JobSeeker)
const toggleSaveJob = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const jobId = req.params.jobId;

    const jobIndex = user.savedJobs.indexOf(jobId);

    if (jobIndex > -1) {
      user.savedJobs.splice(jobIndex, 1);
      await user.save();
      res.status(200).json({ success: true, message: 'Job unsaved', saved: false });
    } else {
      user.savedJobs.push(jobId);
      await user.save();
      res.status(200).json({ success: true, message: 'Job saved', saved: true });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  changeUserRole,
  deleteUser,
  getStats,
  getSavedJobs,
  toggleSaveJob,
};
