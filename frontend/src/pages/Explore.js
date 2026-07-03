import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { eventAPI } from '../api/axios';
import Navbar from '../components/Navbar';
import EventCard from '../components/EventCard';
import styles from './Explore.module.css';

const CATEGORIES = ['All', 'Tech', 'Cultural', 'Sports', 'Workshop', 'Fest'];

export default function Explore() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (category !== 'All') params.category = category;
    if (status) params.status = status;
    setLoading(true);
    eventAPI.getEvents(params).then(res => { setEvents(res.data); setLoading(false); }).catch(() => setLoading(false));
  }, [search, category, status]);

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.hero}>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={styles.heroTitle}>
          Find your next <span className="gradient-text">campus moment</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input className={styles.search} placeholder="Search events, workshops, fests..." value={search} onChange={e => setSearch(e.target.value)} />
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className={styles.filters}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)} className={`${styles.filterBtn} ${category === c ? styles.active : ''}`}>{c}</button>
          ))}
          <select className={styles.statusSelect} value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="upcoming">Upcoming</option>
            <option value="live">Live Now</option>
            <option value="completed">Completed</option>
          </select>
        </motion.div>
      </div>

      <div className={styles.content}>
        {loading ? (
          <div className={styles.loading}>
            {[...Array(6)].map((_, i) => <div key={i} className={styles.skeleton} />)}
          </div>
        ) : events.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={styles.empty}>
            <span style={{fontSize:'4rem'}}>🎭</span>
            <h3>No events found</h3>
            <p>Try changing your filters or check back later.</p>
          </motion.div>
        ) : (
          <div className={styles.grid}>
            {events.map((e, i) => <EventCard key={e._id} event={e} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
