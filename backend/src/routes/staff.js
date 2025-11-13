const express = require('express');
const router = express.Router();
const {
  getStaff,
  getStaffMember,
  createStaff,
  updateStaff,
  deleteStaff,
  updateSchedule,
  addViolation
} = require('../controllers/staffController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getStaff)
  .post(authorize('admin'), createStaff);

router.route('/:id')
  .get(getStaffMember)
  .put(authorize('admin', 'manager'), updateStaff)
  .delete(authorize('admin'), deleteStaff);

router.put('/:id/schedule', authorize('admin', 'manager'), updateSchedule);
router.post('/:id/violations', authorize('admin', 'manager'), addViolation);

module.exports = router;
