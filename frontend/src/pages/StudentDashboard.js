import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { registrationAPI } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { QRCodeSVG } from 'qrcode.react';
import styles from './StudentDashboard.module.css';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedQR, setExpandedQR] = useState(null);

  useEffect(() => {
    registrationAPI.getMyRegistrations().then(res => { setRegistrations(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const upcoming = registrations.filter(r => r.event?.status !== 'completed');
  const attended = registrations.filter(r => r.checkedIn);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} className={styles.header}>
          <div className={styles.avatarLg} style={{ background: user?.avatarColor }}>{user?.name?.[0]?.toUpperCase()}</div>
          <div>
            <h1 className={styles.greeting}>Hey, {user?.name?.split(' ')[0]} 👋</h1>
            <p className={styles.sub}>{user?.college || 'Your campus events, all in one place'}</p>
          </div>
        </motion.div>

        <div className={styles.stats}>
          {[
            { label: 'Registered', value: registrations.length, color: 'var(--purple)' },
            { label: 'Attended', value: attended.length, color: 'var(--cyan)' },
            { label: 'Upcoming', value: upcoming.length, color: 'var(--pink)' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }} className={`glass ${styles.statCard}`}>
              <div className={styles.statNum} style={{ color: s.color }}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>My Registrations</h2>
          {loading ? <p className={styles.dimText}>Loading...</p> : registrations.length === 0 ? (
            <div className={styles.empty}>
              <span style={{fontSize:'3rem'}}>🎟️</span>
              <p>No registrations yet.</p>
              <Link to="/explore" className={styles.exploreBtn}>Explore Events</Link>
            </div>
          ) : (
            <div className={styles.regGrid}>
              {registrations.map((reg, i) => (
                <motion.div key={reg._id} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.06 }} className={`glass ${styles.regCard}`} style={{ borderTop: `3px solid ${reg.event?.bannerColor || 'var(--purple)'}` }}>
                  <div className={styles.regTop}>
                    <div>
                      <h3 className={styles.regTitle}>{reg.event?.title || 'Event'}</h3>
                      <div className={styles.regMeta}>
                        <span>📍 {reg.event?.venue}</span>
                        <span>📅 {reg.event?.date ? new Date(reg.event.date).toLocaleDateString('en-IN',{day:'numeric',month:'short'}) : ''}</span>
                      </div>
                    </div>
                    {reg.checkedIn
                      ? <span className={styles.checkedInBadge}>✅ Attended</span>
                      : <span className={styles.pendingBadge}>Registered</span>
                    }
                  </div>
                  <button onClick={() => setExpandedQR(expandedQR === reg._id ? null : reg._id)} className={styles.qrToggle}>
                    {expandedQR === reg._id ? 'Hide QR ↑' : 'Show QR Code 📱'}
                  </button>
                  {expandedQR === reg._id && (
                    <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} className={styles.qrWrap}>
                      <QRCodeSVG value={reg.qrCode || 'eventflow'} size={150} bgColor="transparent" fgColor="#F5F5F7" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
