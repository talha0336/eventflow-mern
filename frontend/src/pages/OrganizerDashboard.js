import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { eventAPI } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import styles from './OrganizerDashboard.module.css';

const STATUS_COLORS = { upcoming: 'var(--cyan)', live: 'var(--pink)', completed: 'var(--text-dim)', cancelled: '#e53e3e' };

export default function OrganizerDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState({ totalEvents:0, totalRegistrations:0, totalCheckedIn:0, liveEvents:0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([eventAPI.getMyEvents(), eventAPI.getDashboardStats()])
      .then(([evRes, stRes]) => { setEvents(evRes.data); setStats(stRes.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await eventAPI.deleteEvent(id);
      setEvents(prev => prev.filter(e => e._id !== id));
      toast.success('Event deleted');
    } catch { toast.error('Could not delete event'); }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await eventAPI.updateEvent(id, { status });
      setEvents(prev => prev.map(e => e._id === id ? {...e, status} : e));
      toast.success('Status updated!');
    } catch { toast.error('Failed to update status'); }
  };

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} className={styles.header}>
          <div>
            <h1 className={styles.heading}>Organizer Dashboard</h1>
            <p className={styles.sub}>Manage your events, track attendance</p>
          </div>
          <Link to="/organizer/create">
            <motion.span whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }} className={styles.createBtn}>+ Create Event</motion.span>
          </Link>
        </motion.div>

        <div className={styles.statsGrid}>
          {[
            { label:'Total Events', value: stats.totalEvents, color:'var(--purple)', icon:'🎉' },
            { label:'Total Registrations', value: stats.totalRegistrations, color:'var(--pink)', icon:'🎟️' },
            { label:'Check-ins', value: stats.totalCheckedIn, color:'var(--cyan)', icon:'✅' },
            { label:'Live Now', value: stats.liveEvents, color:'var(--yellow)', icon:'🔴' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }} className={`glass ${styles.statCard}`}>
              <span className={styles.statIcon}>{s.icon}</span>
              <div className={styles.statNum} style={{ color: s.color }}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>My Events</h2>
          {loading ? <p style={{color:'var(--text-dim)'}}>Loading events...</p> : events.length === 0 ? (
            <div className={styles.empty}>
              <span style={{fontSize:'3rem'}}>🎭</span>
              <p>No events yet. Create your first one!</p>
              <Link to="/organizer/create" className={styles.createBtn}>+ Create Event</Link>
            </div>
          ) : (
            <div className={styles.eventsTable}>
              {events.map((ev, i) => (
                <motion.div key={ev._id} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.05 }} className={`glass ${styles.eventRow}`} style={{ borderLeft: `3px solid ${ev.bannerColor}` }}>
                  <div className={styles.eventInfo}>
                    <h3 className={styles.eventTitle}>{ev.title}</h3>
                    <div className={styles.eventMeta}>
                      <span>📅 {new Date(ev.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}</span>
                      <span>📍 {ev.venue}</span>
                      <span>🎟️ {ev.totalRegistrations || 0}/{ev.capacity} registered</span>
                      <span>✅ {ev.checkedInCount || 0} checked in</span>
                    </div>
                  </div>
                  <div className={styles.eventActions}>
                    <select value={ev.status} onChange={e => handleStatusChange(ev._id, e.target.value)} className={styles.statusSelect} style={{ color: STATUS_COLORS[ev.status] }}>
                      <option value="upcoming">Upcoming</option>
                      <option value="live">Live</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <Link to={`/organizer/checkin/${ev._id}`} className={styles.checkinBtn}>📱 Check-In</Link>
                    <button onClick={() => handleDelete(ev._id)} className={styles.deleteBtn}>🗑️</button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
