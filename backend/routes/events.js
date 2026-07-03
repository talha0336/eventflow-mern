const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { getEvents, getEvent, createEvent, updateEvent, deleteEvent, getMyEvents, getDashboardStats } = require('../controllers/eventController');

router.get('/', getEvents);
router.get('/my-events', protect, authorize('organizer', 'admin'), getMyEvents);
router.get('/dashboard-stats', protect, authorize('organizer', 'admin'), getDashboardStats);
router.get('/:id', getEvent);
router.post('/', protect, authorize('organizer', 'admin'), createEvent);
router.put('/:id', protect, authorize('organizer', 'admin'), updateEvent);
router.delete('/:id', protect, authorize('organizer', 'admin'), deleteEvent);

module.exports = router;
