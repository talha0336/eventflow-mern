import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import styles from './EventCard.module.css';

const CATEGORY_EMOJI = { Tech: '💻', Cultural: '🎭', Sports: '⚽', Workshop: '🛠️', Fest: '🎉' };
const STATUS_STYLE = { upcoming: { color: '#00D9C0', label: 'Upcoming' }, live: { color: '#FF6B9D', label: '🔴 LIVE' }, completed: { color: '#9B9BA8', label: 'Completed' }, cancelled: { color: '#e53e3e', label: 'Cancelled' } };

export default function EventCard({ event, index = 0 }) {
  const st = STATUS_STYLE[event.status] || STATUS_STYLE.upcoming;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.45, ease: [0.22,1,0.36,1] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      <Link to={`/event/${event._id}`} className={`glass ${styles.card}`}>
        <div className={styles.banner} style={{ background: `linear-gradient(135deg, ${event.bannerColor}22, ${event.bannerColor}44)`, borderBottom: `2px solid ${event.bannerColor}55` }}>
          <span className={styles.categoryEmoji}>{CATEGORY_EMOJI[event.category] || '📅'}</span>
          <span className={styles.statusBadge} style={{ color: st.color, borderColor: `${st.color}44`, background: `${st.color}15` }}>{st.label}</span>
        </div>
        <div className={styles.body}>
          <span className={styles.category}>{event.category}</span>
          <h3 className={styles.title}>{event.title}</h3>
          <div className={styles.meta}>
            <span>📍 {event.venue}</span>
            <span>📅 {new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            <span>⏰ {event.time}</span>
          </div>
          <div className={styles.footer}>
            <span className={styles.organizer}>by {event.organizer?.name || 'Organizer'}</span>
            <span className={styles.capacity}>🎟️ {event.capacity} seats</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
