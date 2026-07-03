import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { eventAPI } from '../api/axios';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import styles from './CreateEvent.module.css';

const CATEGORIES = ['Tech', 'Cultural', 'Sports', 'Workshop', 'Fest'];

export default function CreateEvent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ title:'', description:'', category:'Tech', venue:'', date:'', time:'', capacity:100 });
  const up = (field, val) => setForm(f => ({...f, [field]: val}));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await eventAPI.createEvent(form);
      toast.success('Event created! 🎉');
      navigate('/organizer');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create event');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
          <h1 className={styles.heading}>Create an Event</h1>
          <p className={styles.sub}>Fill in the details and go live 🚀</p>
        </motion.div>

        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className={`glass ${styles.formCard}`}>
          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.field}>
              <label>Event Title *</label>
              <input type="text" placeholder="e.g. TechFest 2025 — Hackathon" value={form.title} onChange={e => up('title', e.target.value)} required />
            </div>
            <div className={styles.field}>
              <label>Description</label>
              <textarea placeholder="What's this event about?" value={form.description} onChange={e => up('description', e.target.value)} rows={4} />
            </div>
            <div className={styles.row2}>
              <div className={styles.field}>
                <label>Category *</label>
                <select value={form.category} onChange={e => up('category', e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.field}>
                <label>Capacity *</label>
                <input type="number" min="1" value={form.capacity} onChange={e => up('capacity', Number(e.target.value))} required />
              </div>
            </div>
            <div className={styles.field}>
              <label>Venue *</label>
              <input type="text" placeholder="e.g. Main Auditorium, LR Tiwari College" value={form.venue} onChange={e => up('venue', e.target.value)} required />
            </div>
            <div className={styles.row2}>
              <div className={styles.field}>
                <label>Date *</label>
                <input type="date" value={form.date} onChange={e => up('date', e.target.value)} required />
              </div>
              <div className={styles.field}>
                <label>Time *</label>
                <input type="time" value={form.time} onChange={e => up('time', e.target.value)} required />
              </div>
            </div>
            <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.98 }} type="submit" disabled={loading} className={styles.submitBtn}>
              {loading ? 'Creating...' : '🎉 Create Event'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
