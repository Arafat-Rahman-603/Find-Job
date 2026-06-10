const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJob,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
  updateJobStatus,
  getPendingJobs,
  getAllJobs,
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getJobs);

// Protected routes — order matters: specific before :id
router.get('/my-jobs', protect, authorize('recruiter'), getMyJobs);
router.get('/pending', protect, authorize('admin'), getPendingJobs);
router.get('/all', protect, authorize('admin'), getAllJobs);

router.get('/:id', getJob);
router.post('/', protect, authorize('recruiter'), createJob);
router.put('/:id', protect, authorize('recruiter', 'admin'), updateJob);
router.delete('/:id', protect, authorize('recruiter', 'admin'), deleteJob);
router.patch('/:id/status', protect, authorize('admin'), updateJobStatus);

module.exports = router;
