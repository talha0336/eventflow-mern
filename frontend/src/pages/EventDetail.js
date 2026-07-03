import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { eventAPI, registrationAPI } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';
import styles from './EventDetail.module.css';

const CATEGORY_EMOJI = { Tech:'💻', Cultural:'🎭', Sports:'⚽', Workshop:'🛠️', Fest:'🎉' };

export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [myReg, setMyReg] = useState(null);

  useEffect(() => {
    eventAPI.getEvent(id).then(res => { setEvent(res.data); setLoading(false); }).catch(() => setLoading(false));
    if (user) {
      registrationAPI.getMyRegistrations().then(res => {
        const found = res.data.find(r => r.event?._id === id || r.event === id);
        setMyReg(found || null);
      }).catch(() => {});
    }
  }, [id, user]);

  const handleRegister = async () => {
    if (!user) { toast.error('Log in first!'); navigate('/login'); return; }
    setRegistering(true);
    try {
      const res = await registrationAPI.register(id);
      setMyReg(res.data);
      toast.success('You\'re registered! 🎉 Check your QR code below.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setRegistering(false); }
  };

  if (loading) return <div className={styles.loadWrap}><Navbar /><div className={styles.loading}>Loading event...</div></div>;
  if (!event) return <div className={styles.loadWrap}><Navbar /><div className={styles.loading}>Event not found</div></div>;

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.hero} style={{ '--accent': event.bannerColor }}>
        <motion.div className={styles.heroBg} style={{ background: `radial-gradient(ellipse at 50% 0%, ${event.bannerColor}30, transparent 70%)` }} />
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className={styles.heroContent}>
          <span className={styles.categoryBadge}>{CATEGORY_EMOJI[event.category]} {event.category}</span>
          <h1 className={styles.title}>{event.title}</h1>
          <div className={styles.metaRow}>
            <span className={styles.metaChip}>📍 {event.venue}</span>
            <span className={styles.metaChip}>📅 {new Date(event.date).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}</span>
            <span className={styles.metaChip}>⏰ {event.time}</span>
            <span className={styles.metaChip}>🎟️ {event.capacity} seats</span>
          </div>
        </motion.div>
      </div>

      <div className={styles.body}>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} className={`glass ${styles.mainCard}`}>
          <h2>About this event</h2>
          <p className={styles.desc}>{event.description || 'No description provided for this event.'}</p>
          <div className={styles.organized}>Organized by <strong>{event.organizer?.name}</strong></div>

          {!myReg && user?.role === 'student' && (
            <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }} onClick={handleRegister} disabled={registering} className={styles.registerBtn}>
              {registering ? 'Registering...' : '🎟️ Register for this Event'}
            </motion.button>
          )}

          {!user && (
            <button onClick={() => navigate('/login')} className={styles.registerBtn}>Log in to Register</button>
          )}

          {myReg && (
            <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} className={styles.qrCard}>
              <div className={styles.qrTitle}>✅ You're registered!</div>
              <p className={styles.qrSub}>Show this QR code at the entrance for check-in</p>
              <div className={styles.qrBox}>
                <QRCodeSVG value={myReg.qrCode || 'eventflow-qr'} size={180} bgColor="transparent" fgColor="#F5F5F7" level="H" />
              </div>
              {myReg.checkedIn && (
                <div className={styles.checkedInBadge}>✅ Checked in at {new Date(myReg.checkedInAt).toLocaleTimeString()}</div>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
