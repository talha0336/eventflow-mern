import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { registrationAPI, eventAPI } from '../api/axios';
import Navbar from '../components/Navbar';
import toast from 'react-hot-toast';
import styles from './CheckIn.module.css';

export default function CheckIn() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const loadData = () => {
    Promise.all([eventAPI.getEvent(eventId), registrationAPI.getEventRegistrations(eventId)])
      .then(([evRes, regRes]) => { setEvent(evRes.data); setRegistrations(regRes.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadData(); }, [eventId]);

  const handleCheckIn = async (regId, name) => {
    try {
      await registrationAPI.checkIn(regId);
      setRegistrations(prev => prev.map(r => r._id === regId ? {...r, checkedIn: true, checkedInAt: new Date()} : r));
      toast.success(`${name} checked in! ✅`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Check-in failed');
    }
  };

  const filtered = registrations.filter(r =>
    r.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
    r.user?.email?.toLowerCase().includes(search.toLowerCase())
  );

  const checkedInCount = registrations.filter(r => r.checkedIn).length;

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        {event && (
          <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} className={styles.header}>
            <h1 className={styles.heading}>📱 Check-In: {event.title}</h1>
            <div className={styles.progress}>
              <span className={styles.progressNum}>{checkedInCount} / {registrations.length}</span>
              <span className={styles.progressLabel}>checked in</span>
              <div className={styles.progressBar}>
                <motion.div className={styles.progressFill}
                  initial={{ width:0 }}
                  animate={{ width: registrations.length ? `${(checkedInCount/registrations.length)*100}%` : '0%' }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>
        )}

        <input className={styles.search} placeholder="Search by name or email..." value={search} onChange={e => setSearch(e.target.value)} />

        {loading ? <p className={styles.dim}>Loading attendees...</p> : filtered.length === 0 ? (
          <p className={styles.dim}>No registrations found.</p>
        ) : (
          <div className={styles.list}>
            <AnimatePresence>
              {filtered.map((reg, i) => (
                <motion.div key={reg._id} initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.04 }}
                  className={`glass ${styles.regRow} ${reg.checkedIn ? styles.checkedRow : ''}`}>
                  <div className={styles.userInfo}>
                    <div className={styles.avatar} style={{ background: reg.user?.avatarColor || '#6C5CE7' }}>
                      {reg.user?.name?.[0]?.toUpperCase()}
                    </div>
                    <div>
                      <div className={styles.userName}>{reg.user?.name}</div>
                      <div className={styles.userEmail}>{reg.user?.email}</div>
                      {reg.checkedIn && <div className={styles.checkedTime}>Checked in at {new Date(reg.checkedInAt).toLocaleTimeString()}</div>}
                    </div>
                  </div>
                  {reg.checkedIn
                    ? <span className={styles.doneBadge}>✅ Done</span>
                    : <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}
                        onClick={() => handleCheckIn(reg._id, reg.user?.name)} className={styles.checkInBtn}>
                        Check In →
                      </motion.button>
                  }
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
