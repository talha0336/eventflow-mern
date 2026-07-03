const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const { registerForEvent, getMyRegistrations, getEventRegistrations, checkIn } = require('../controllers/registrationController');

router.use(protect);
router.post('/', registerForEvent);
router.get('/my', getMyRegistrations);
router.get('/event/:eventId', authorize('organizer', 'admin'), getEventRegistrations);
router.post('/check-in', authorize('organizer', 'admin'), checkIn);

module.exports = router;
