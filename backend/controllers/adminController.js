const User = require('../models/User');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    if (!['student', 'organizer', 'admin'].includes(role))
      return res.status(400).json({ message: 'Invalid role' });
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString())
      return res.status(400).json({ message: 'Cannot delete yourself' });
    await User.findByIdAndDelete(req.params.id);
    await Registration.deleteMany({ user: req.params.id });
    res.json({ message: 'User deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getPlatformStats = async (req, res) => {
  try {
    const [totalUsers, totalEvents, totalRegistrations, organizers] = await Promise.all([
      User.countDocuments(),
      Event.countDocuments(),
      Registration.countDocuments(),
      User.countDocuments({ role: 'organizer' }),
    ]);
    const recentUsers = await User.find().select('-password').sort({ createdAt: -1 }).limit(5);
    const recentEvents = await Event.find().populate('organizer', 'name').sort({ createdAt: -1 }).limit(5);
    res.json({ totalUsers, totalEvents, totalRegistrations, organizers, recentUsers, recentEvents });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const deleteAnyEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    await Registration.deleteMany({ event: req.params.id });
    res.json({ message: 'Event deleted by admin' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { getAllUsers, updateUserRole, deleteUser, getPlatformStats, deleteAnyEvent };
