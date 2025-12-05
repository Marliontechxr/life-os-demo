import React, { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  Home, Camera, Droplets, Zap, ShoppingBag, 
  Trophy, User, Gift, Target, Users,
  Bell, X, LogOut, BookOpen, Brain
} from 'lucide-react'

const studentNavItems = [
  { path: '/app', icon: Home, label: 'Home', exact: true },
  { path: '/app/scan', icon: Camera, label: 'Scan' },
  { path: '/app/water', icon: Droplets, label: 'Water' },
  { path: '/app/energy', icon: Zap, label: 'Energy' },
  { path: '/app/profile', icon: User, label: 'Profile' },
]

const ambassadorNavItems = [
  { path: '/app', icon: Home, label: 'Home', exact: true },
  { path: '/app/review', icon: Users, label: 'Review' },
  { path: '/app/scan', icon: Camera, label: 'Scan' },
  { path: '/app/leaderboard', icon: Trophy, label: 'Ranks' },
  { path: '/app/profile', icon: User, label: 'Profile' },
]

export default function MobileLayout() {
  const { currentUser, notifications, markNotificationRead, logout } = useApp()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  if (!currentUser) return null

  const navItems = currentUser.role === 'ambassador' ? ambassadorNavItems : studentNavItems
  const unreadCount = notifications.filter(n => !n.read).length

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div style={{
      minHeight: '100vh',
      minHeight: '100dvh',
      background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: '430px',
      margin: '0 auto',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        paddingTop: 'max(env(safe-area-inset-top), 12px)',
        background: 'rgba(15, 23, 42, 0.9)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0d9488, #0f766e)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
          }}>
            🌱
          </div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: '700', color: 'white' }}>LiFE-OS</div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>{currentUser.campus}</div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 10px',
            background: 'rgba(13, 148, 136, 0.15)',
            borderRadius: '16px',
            border: '1px solid rgba(13, 148, 136, 0.3)',
          }}>
            <span style={{ fontSize: '12px' }}>🍃</span>
            <span style={{ fontSize: '13px', fontWeight: '700', color: '#14b8a6' }}>
              {currentUser.lifePoints?.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => setShowNotifications(true)}
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Bell size={16} color="#94a3b8" />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#ef4444',
                fontSize: '9px',
                fontWeight: '700',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setShowLogoutConfirm(true)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <LogOut size={16} color="#ef4444" />
          </button>
        </div>
      </header>

      <main style={{
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        paddingBottom: '90px',
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '430px',
        padding: '8px 12px',
        paddingBottom: 'max(env(safe-area-inset-bottom), 8px)',
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        zIndex: 100,
      }}>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = item.exact 
            ? location.pathname === item.path 
            : location.pathname.startsWith(item.path)
          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                padding: '8px 14px',
                borderRadius: '12px',
                background: isActive ? 'rgba(13, 148, 136, 0.15)' : 'transparent',
                textDecoration: 'none',
              }}
            >
              <Icon size={20} color={isActive ? '#14b8a6' : '#64748b'} strokeWidth={isActive ? 2.5 : 2} />
              <span style={{
                fontSize: '10px',
                fontWeight: isActive ? '600' : '500',
                color: isActive ? '#14b8a6' : '#64748b',
              }}>
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </nav>

      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.5)', zIndex: 200 }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '85%',
                maxWidth: '340px',
                background: '#1e293b',
                zIndex: 201,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px',
                paddingTop: 'max(env(safe-area-inset-top), 16px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
              }}>
                <h2 style={{ fontSize: '16px', fontWeight: '700' }}>Notifications</h2>
                <button onClick={() => setShowNotifications(false)} style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  background: 'rgba(255, 255, 255, 0.05)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: 'none',
                }}>
                  <X size={16} color="#94a3b8" />
                </button>
              </div>
              <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                {notifications.map((n) => (
                  <div key={n.id} onClick={() => markNotificationRead(n.id)} style={{
                    padding: '14px',
                    background: n.read ? 'transparent' : 'rgba(13, 148, 136, 0.1)',
                    borderRadius: '12px', marginBottom: '8px', cursor: 'pointer',
                    border: n.read ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid rgba(13, 148, 136, 0.3)',
                  }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {n.type === 'ai' && <Brain size={14} color="#a78bfa" />}
                      {n.title}
                    </div>
                    <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '6px' }}>{n.message}</div>
                    <div style={{ fontSize: '10px', color: '#64748b' }}>{n.time}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowLogoutConfirm(false)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0, 0, 0, 0.6)', zIndex: 300,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{ background: '#1e293b', borderRadius: '20px', padding: '24px', width: '100%', maxWidth: '300px', textAlign: 'center' }}
            >
              <div style={{
                width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(239, 68, 68, 0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
              }}>
                <LogOut size={28} color="#ef4444" />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>Logout?</h3>
              <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>Are you sure you want to logout?</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setShowLogoutConfirm(false)} style={{
                  flex: 1, padding: '12px', background: 'rgba(255, 255, 255, 0.1)', border: 'none',
                  borderRadius: '10px', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                }}>
                  Cancel
                </button>
                <button onClick={handleLogout} style={{
                  flex: 1, padding: '12px', background: 'linear-gradient(135deg, #ef4444, #dc2626)', border: 'none',
                  borderRadius: '10px', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                }}>
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
