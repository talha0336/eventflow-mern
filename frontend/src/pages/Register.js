import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './Auth.module.css';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'student', college: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    setLoading(true);
    try {
      const data = await register(form);
      toast.success(`Welcome to EventFlow, ${data.name.split(' ')[0]}! ✨`);
      navigate(data.role === 'student' ? '/dashboard' : '/organizer');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <motion.div className={styles.blobA} animate={{ x: [0,20,0], y:[0,-15,0] }} transition={{ duration: 7, repeat: Infinity }} />
      <motion.div className={styles.blobB} animate={{ x: [0,-25,0], y:[0,20,0] }} transition={{ duration: 9, repeat: Infinity }} />

      <motion.div initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }} className={`glass ${styles.card}`}>
        <Link to="/" className={styles.logo}>⚡ EventFlow</Link>
        <h2 className={styles.title}>Create account</h2>
        <p className={styles.sub}>Join as a student or start organizing events</p>

        <div className={styles.roleToggle}>
          {['student', 'organizer'].map(r => (
            <button type="button" key={r} onClick={() => setForm({...form, role: r})}
              className={`${styles.roleBtn} ${form.role === r ? styles.roleActive : ''}`}>
              {r === 'student' ? '🎓 Student' : '🎤 Organizer'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Full Name</label>
            <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
          </div>
          <div className={styles.field}>
            <label>Email</label>
            <input type="email" placeholder="you@college.edu" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className={styles.field}>
            <label>College</label>
            <input type="text" placeholder="Your college name" value={form.college} onChange={e => setForm({...form, college: e.target.value})} />
          </div>
          <div className={styles.field}>
            <label>Password</label>
            <input type="password" placeholder="Min. 6 characters" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Creating...' : 'Create Account →'}
          </motion.button>
        </form>
        <p className={styles.switch}>Already have an account? <Link to="/login">Log in</Link></p>
      </motion.div>
    </div>
  );
}
