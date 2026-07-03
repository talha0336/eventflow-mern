import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out!');
    navigate('/');
  };

  return (
    <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className={`glass ${styles.nav}`}>
      <Link to="/" className={styles.brand}>⚡ EventFlow</Link>
      <div className={styles.center}>
        <Link to="/explore" className={styles.link}>Explore</Link>
        {user && (
          <Link to={user.role === 'student' ? '/dashboard' : '/organizer'} className={styles.link}>
            {user.role === 'student' ? 'My Events' : 'Dashboard'}
          </Link>
        )}
        {(user?.role === 'organizer' || user?.role === 'admin') && (
          <Link to="/organizer/create" className={styles.link}>Create Event</Link>
        )}
      </div>
      <div className={styles.right}>
        {user ? (
          <div className={styles.userRow}>
            <div className={styles.avatar} style={{ background: user.avatarColor }}>{user.name[0].toUpperCase()}</div>
            <span className={styles.userName}>{user.name.split(' ')[0]}</span>
            <button onClick={handleLogout} className={styles.logoutBtn}>Log out</button>
          </div>
        ) : (
          <div className={styles.authBtns}>
            <Link to="/login" className={styles.loginBtn}>Log in</Link>
            <Link to="/register" className={styles.registerBtn}>Sign up</Link>
          </div>
        )}
      </div>
    </motion.nav>
  );
}
