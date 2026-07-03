const Event = require('../models/Event');
const Registration = require('../models/Registration');

const getEvents = async (req, res) => {
  try {
    const { category, status, search } = req.query;
    let query = {};
    if (category) query.category = category;
    if (status) query.status = status;
    if (search) query.title = { $regex: search, $options: 'i' };
    const events = await Event.find(query).populate('organizer', 'name').sort({ date: 1 });
    res.json(events);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    const registrationCount = await Registration.countDocuments({ event: event._id });
    res.json({ ...event.toObject(), registrationCount });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const createEvent = async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, organizer: req.user._id });
    res.status(201).json(event);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndUpdate(
      { _id: req.params.id, organizer: req.user._id },
      req.body, { new: true, runValidators: true }
    );
    if (!event) return res.status(404).json({ message: 'Event not found or unauthorized' });
    res.json(event);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findOneAndDelete({ _id: req.params.id, organizer: req.user._id });
    if (!event) return res.status(404).json({ message: 'Event not found or unauthorized' });
    await Registration.deleteMany({ event: req.params.id });
    res.json({ message: 'Event deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user._id }).sort({ createdAt: -1 });
    const withStats = await Promise.all(events.map(async (e) => {
      const total = await Registration.countDocuments({ event: e._id });
      const checkedIn = await Registration.countDocuments({ event: e._id, checkedIn: true });
      return { ...e.toObject(), totalRegistrations: total, checkedInCount: checkedIn };
    }));
    res.json(withStats);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getDashboardStats = async (req, res) => {
  try {
    const Event_ = await Event.find({ organizer: req.user._id });
    const eventIds = Event_.map(e => e._id);
    const totalEvents = Event_.length;
    const totalRegistrations = await Registration.countDocuments({ event: { $in: eventIds } });
    const totalCheckedIn = await Registration.countDocuments({ event: { $in: eventIds }, checkedIn: true });
    const liveEvents = Event_.filter(e => e.status === 'live').length;
    res.json({ totalEvents, totalRegistrations, totalCheckedIn, liveEvents });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getEvents, getEvent, createEvent, updateEvent, deleteEvent, getMyEvents, getDashboardStats };
