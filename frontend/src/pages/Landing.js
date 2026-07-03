import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Landing.module.css';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }) };

const FEATURES = [
  { icon: '🎟️', title: 'One-Tap Registration', desc: 'Sign up for any campus event in seconds. No forms, no friction.' },
  { icon: '📱', title: 'QR Check-In', desc: 'Skip the lines. Flash your QR, you\'re in. Organizers scan & go.' },
  { icon: '📊', title: 'Live Dashboards', desc: 'Real-time attendance tracking for organizers. Numbers update instantly.' },
  { icon: '🏆', title: 'Auto Certificates', desc: 'Attended an event? Your certificate generates itself. Zero manual work.' },
];

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className={styles.brand}>
          <span className={styles.brandIcon}>⚡</span> EventFlow
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className={styles.navRight}>
          <Link to="/explore" className={styles.navLink}>Explore</Link>
          {user ? (
            <Link to={user.role === 'student' ? '/dashboard' : '/organizer'} className={styles.navCta}>Dashboard</Link>
          ) : (
            <>
              <Link to="/login" className={styles.navLink}>Log in</Link>
              <Link to="/register" className={styles.navCta}>Get Started</Link>
            </>
          )}
        </motion.div>
      </nav>

      <section className={styles.hero}>
        <motion.div className={styles.blob1} animate={{ x: [0, 30, 0], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className={styles.blob2} animate={{ x: [0, -40, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }} />

        <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp} className={styles.badge}>
          ✨ Built for campus chaos, organized
        </motion.div>

        <motion.h1 custom={1} initial="hidden" animate="visible" variants={fadeUp} className={styles.heroTitle}>
          Campus events,<br/><span className="gradient-text">finally sorted</span>
        </motion.h1>

        <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp} className={styles.heroSub}>
          Register, check in with a QR scan, and get your certificate — all without the WhatsApp group chaos and Excel sheet madness.
        </motion.p>

        <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className={styles.heroActions}>
          <Link to="/explore">
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className={styles.primaryBtn}>
              Explore Events →
            </motion.span>
          </Link>
          <Link to="/register">
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className={styles.secondaryBtn}>
              I'm an Organizer
            </motion.span>
          </Link>
        </motion.div>

        <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp} className={styles.heroStats}>
          {[['500+', 'Events Hosted'], ['12K+', 'Students'], ['98%', 'Check-in Speed']].map(([num, label], i) => (
            <div key={i} className={styles.statItem}>
              <span className={styles.statNum}>{num}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </motion.div>
      </section>

      <section className={styles.features}>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className={styles.featuresTitle}>
          Everything event organizers <span className="gradient-text">actually need</span>
        </motion.h2>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`glass ${styles.featureCard}`}
            >
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className={`glass ${styles.ctaCard}`}>
          <h2>Ready to ditch the spreadsheets?</h2>
          <p>Join organizers who run events without the chaos.</p>
          <Link to="/register">
            <motion.span whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} className={styles.primaryBtn}>
              Start Free →
            </motion.span>
          </Link>
        </motion.div>
      </section>

      <footer className={styles.footer}>
        <p>Built with 💜 by a Computer Engineering student who got tired of manual event check-ins.</p>
      </footer>
    </div>
  );
}
