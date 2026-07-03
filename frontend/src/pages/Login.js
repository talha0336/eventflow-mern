import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './Auth.module.css';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(form.email, form.password);
      toast.success(`Welcome back, ${data.name.split(' ')[0]}! 🎉`);
      navigate(data.role === 'student' ? '/dashboard' : '/organizer');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  return (
    <div className={styles.page}>
      <motion.div className={styles.blobA} animate={{ x: [0,20,0], y:[0,-15,0] }} transition={{ duration: 7, repeat: Infinity }} />
      <motion.div className={styles.blobB} animate={{ x: [0,-25,0], y:[0,20,0] }} transition={{ duration: 9, repeat: Infinity }} />

      <motion.div initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5, ease: [0.22,1,0.36,1] }} className={`glass ${styles.card}`}>
        <Link to="/" className={styles.logo}>⚡ EventFlow</Link>
        <h2 className={styles.title}>Welcome back</h2>
        <p className={styles.sub}>Log in to manage or join events</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Email</label>
            <input type="email" placeholder="you@college.edu" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          </div>
          <div className={styles.field}>
            <label>Password</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className={styles.btn} disabled={loading}>
            {loading ? 'Logging in...' : 'Log In →'}
          </motion.button>
        </form>
        <p className={styles.switch}>New here? <Link to="/register">Create an account</Link></p>
      </motion.div>
    </div>
  );
}
