import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import styles from './AdminDashboard.module.css';
import API from '../api/axios';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/admin/stats'),
      API.get('/admin/users')
    ]).then(([statsRes, usersRes]) => {
      setStats(statsRes.data);
      setUsers(usersRes.data);
    }).finally(() => setLoading(false));
  }, []);

  const handleRoleChange = async (userId, role) => {
    try {
      const res = await API.put(`/admin/users/${userId}/role`, { role });
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: res.data.role } : u));
      toast.success(`Role updated to ${role}!`);
    } catch (err) { toast.error('Failed to update role'); }
  };

  const handleDeleteUser = async (userId, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    try {
      await API.delete(`/admin/users/${userId}`);
      setUsers(prev => prev.filter(u => u._id !== userId));
      toast.success('User deleted');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
  };

  const ROLE_COLORS = { admin: '#FF6B9D', organizer: '#6C5CE7', student: '#00D9C0' };

  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.content}>
        <motion.div initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} className={styles.header}>
          <div>
            <h1 className={styles.heading}>⚙️ Admin Dashboard</h1>
            <p className={styles.sub}>Full platform control</p>
          </div>
          <div className={styles.adminBadge}>👑 Admin</div>
        </motion.div>

        {/* TABS */}
        <div className={styles.tabs}>
          {['overview', 'users'].map(t => (
            <button key={t} onClick={() => setTab(t)} className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}>
              {t === 'overview' ? '📊 Overview' : '👥 Users'}
            </button>
          ))}
        </div>

        {loading ? <p className={styles.dim}>Loading...</p> : (
          <>
            {/* OVERVIEW TAB */}
            {tab === 'overview' && stats && (
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                <div className={styles.statsGrid}>
                  {[
                    { label:'Total Users', value: stats.totalUsers, color:'var(--pink)', icon:'👥' },
                    { label:'Total Events', value: stats.totalEvents, color:'var(--purple)', icon:'🎉' },
                    { label:'Registrations', value: stats.totalRegistrations, color:'var(--cyan)', icon:'🎟️' },
                    { label:'Organizers', value: stats.organizers, color:'var(--yellow)', icon:'🎤' },
                  ].map((s, i) => (
                    <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: i*0.07 }} className={`glass ${styles.statCard}`}>
                      <span className={styles.statIcon}>{s.icon}</span>
                      <div className={styles.statNum} style={{ color: s.color }}>{s.value}</div>
                      <div className={styles.statLabel}>{s.label}</div>
                    </motion.div>
                  ))}
                </div>

                <div className={styles.recentGrid}>
                  <div className={`glass ${styles.recentCard}`}>
                    <h3>Recent Users</h3>
                    {stats.recentUsers.map(u => (
                      <div key={u._id} className={styles.recentRow}>
                        <div className={styles.avatar} style={{ background: u.avatarColor }}>{u.name[0]}</div>
                        <div>
                          <div className={styles.recentName}>{u.name}</div>
                          <div className={styles.recentMeta}>{u.email}</div>
                        </div>
                        <span className={styles.roleBadge} style={{ color: ROLE_COLORS[u.role], background: `${ROLE_COLORS[u.role]}15`, border: `1px solid ${ROLE_COLORS[u.role]}33` }}>{u.role}</span>
                      </div>
                    ))}
                  </div>

                  <div className={`glass ${styles.recentCard}`}>
                    <h3>Recent Events</h3>
                    {stats.recentEvents.map(e => (
                      <div key={e._id} className={styles.recentRow}>
                        <div className={styles.eventDot} style={{ background: e.bannerColor }} />
                        <div>
                          <div className={styles.recentName}>{e.title}</div>
                          <div className={styles.recentMeta}>by {e.organizer?.name}</div>
                        </div>
                        <span className={styles.statusChip}>{e.status}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* USERS TAB */}
            {tab === 'users' && (
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }}>
                <div className={styles.usersList}>
                  {users.map((u, i) => (
                    <motion.div key={u._id} initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.04 }}
                      className={`glass ${styles.userRow}`}>
                      <div className={styles.userInfo}>
                        <div className={styles.avatar} style={{ background: u.avatarColor }}>{u.name[0]}</div>
                        <div>
                          <div className={styles.userName}>{u.name} {u._id === user?._id && <span className={styles.youBadge}>You</span>}</div>
                          <div className={styles.userEmail}>{u.email} • {u.college || 'No college'}</div>
                        </div>
                      </div>
                      <div className={styles.userActions}>
                        <select value={u.role} onChange={e => handleRoleChange(u._id, e.target.value)}
                          className={styles.roleSelect} style={{ color: ROLE_COLORS[u.role] }}
                          disabled={u._id === user?._id}>
                          <option value="student">Student</option>
                          <option value="organizer">Organizer</option>
                          <option value="admin">Admin</option>
                        </select>
                        {u._id !== user?._id && (
                          <button onClick={() => handleDeleteUser(u._id, u.name)} className={styles.deleteBtn}>🗑️</button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
