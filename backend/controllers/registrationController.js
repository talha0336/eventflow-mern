const Registration = require('../models/Registration');
const Event = require('../models/Event');
const QRCode = require('qrcode');
const crypto = require('crypto');

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const existing = await Registration.findOne({ event: eventId, user: req.user._id });
    if (existing) return res.status(400).json({ message: 'Already registered for this event' });

    const count = await Registration.countDocuments({ event: eventId });
    if (count >= event.capacity) return res.status(400).json({ message: 'Event is full' });

    const qrPayload = `${eventId}:${req.user._id}:${crypto.randomBytes(8).toString('hex')}`;
    const qrCode = await QRCode.toDataURL(qrPayload);

    const registration = await Registration.create({
      event: eventId, user: req.user._id, qrCode
    });

    res.status(201).json(registration);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getMyRegistrations = async (req, res) => {
  try {
    const regs = await Registration.find({ user: req.user._id })
      .populate('event', 'title date time venue bannerColor category status');
    res.json(regs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

const getEventRegistrations = async (req, res) => {
  try {
    const event = await Event.findOne({ _id: req.params.eventId, organizer: req.user._id });
    if (!event) return res.status(404).json({ message: 'Event not found or unauthorized' });
    const regs = await Registration.find({ event: req.params.eventId })
      .populate('user', 'name email avatarColor')
      .sort({ createdAt: -1 });
    res.json(regs);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

// Simulates QR scan check-in (organizer scans / enters code)
const checkIn = async (req, res) => {
  try {
    const { registrationId } = req.body;
    const reg = await Registration.findById(registrationId).populate('event');
    if (!reg) return res.status(404).json({ message: 'Registration not found' });
    if (reg.event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized for this event' });
    }
    if (reg.checkedIn) return res.status(400).json({ message: 'Already checked in' });

    reg.checkedIn = true;
    reg.checkedInAt = new Date();
    await reg.save();
    res.json({ message: 'Checked in successfully', registration: reg });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

module.exports = { registerForEvent, getMyRegistrations, getEventRegistrations, checkIn };
