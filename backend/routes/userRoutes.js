const express = require('express');
const router = express.Router();
const {
  getUsers,
  changeUserRole,
  deleteUser,
  getStats,
  getSavedJobs,
  toggleSaveJob,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// Admin routes
router.get('/', protect, authorize('admin'), getUsers);
router.get('/stats', protect, authorize('admin'), getStats);
router.patch('/:id/role', protect, authorize('admin'), changeUserRole);
router.delete('/:id', protect, authorize('admin'), deleteUser);

// JobSeeker saved jobs
router.get('/saved-jobs', protect, authorize('jobseeker'), getSavedJobs);
router.post('/saved-jobs/:jobId', protect, authorize('jobseeker'), toggleSaveJob);

module.exports = router;
