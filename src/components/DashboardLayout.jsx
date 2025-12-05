import React, { useState } from 'react'
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  LayoutDashboard, CheckCircle, BarChart3, FileText,
  Bell, Search, LogOut, ChevronRight, Brain, Building,
  Globe, Users, Settings, Menu, X
} from 'lucide-react'

const coordinatorNavItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Overview', exact: true },
  { path: '/dashboard/validation', icon: CheckCircle, label: 'Validation' },
  { path: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/dashboard/ai', icon: Brain, label: 'AI Monitor' },
  { path: '/dashboard/reports', icon: FileText, label: 'Reports' },
]

const adminNavItems = [
  { path: '/dashboard/national', icon: Globe, label: 'National View' },
  { path: '/dashboard/campuses', icon: Building, label: 'Campuses' },
  { path: '/dashboard/validation', icon: CheckCircle, label: 'Validation' },
  { path: '/dashboard/ai', icon: Brain, label: 'AI System' },
  { path: '/dashboard/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/dashboard/reports', icon: FileText, label: 'Reports' },
]

export default function DashboardLayout() {
  const { currentUser, logout } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  if (!currentUser) return null

  const isAdmin = currentUser.role === 'admin'
  const navItems = isAdmin ? adminNavItems : coordinatorNavItems

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', display: 'flex' }}>
      {/* Desktop Sidebar */}
      <aside style={{
        width: sidebarOpen ? '260px' : '80px',
        background: '#1e293b',
        borderRight: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        transition: 'width 0.3s ease',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        zIndex: 100,
      }}>
        <div style={{
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #0d9488, #0f766e)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
          }}>
            🌱
          </div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: 'white' }}>LiFE-OS</div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>
                {isAdmin ? 'National Dashboard' : 'Campus Dashboard'}
              </div>
            </div>
          )}
        </div>

        <nav style={{ flex: 1, padding: '16px 12px' }}>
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
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(13, 148, 136, 0.15)' : 'transparent',
                  textDecoration: 'none',
                  marginBottom: '4px',
                  transition: 'all 0.2s',
                }}
              >
                <Icon size={20} color={isActive ? '#14b8a6' : '#64748b'} />
                {sidebarOpen && (
                  <span style={{
                    fontSize: '13px',
                    fontWeight: isActive ? '600' : '500',
                    color: isActive ? '#14b8a6' : '#94a3b8',
                  }}>
                    {item.label}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div style={{ padding: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            marginBottom: '12px',
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: isAdmin ? 'rgba(139, 92, 246, 0.2)' : 'rgba(59, 130, 246, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
            }}>
              {currentUser.avatar}
            </div>
            {sidebarOpen && (
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser.name}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {isAdmin ? currentUser.organization : currentUser.campus}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: sidebarOpen ? 'flex-start' : 'center',
              gap: '12px',
              padding: '12px 14px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              borderRadius: '10px',
              color: '#ef4444',
              fontSize: '13px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            <LogOut size={18} />
            {sidebarOpen && 'Logout'}
          </button>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{
            position: 'absolute',
            top: '50%',
            right: '-14px',
            transform: 'translateY(-50%)',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: '#1e293b',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b',
          }}
        >
          <ChevronRight size={14} style={{ transform: sidebarOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }} />
        </button>
      </aside>

      {/* Main Content */}
      <div style={{
        flex: 1,
        marginLeft: sidebarOpen ? '260px' : '80px',
        transition: 'margin-left 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}>
        <header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 24px',
          background: 'rgba(30, 41, 59, 0.5)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px 16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '10px',
            width: '280px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Search..."
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                color: 'white',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '20px', padding: '0 20px', borderRight: '1px solid rgba(255, 255, 255, 0.05)' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#22c55e' }}>
                  {isAdmin ? '156' : currentUser.activeUsers?.toLocaleString()}
                </div>
                <div style={{ fontSize: '10px', color: '#64748b' }}>{isAdmin ? 'Campuses' : 'Active Users'}</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#f59e0b' }}>
                  {isAdmin ? currentUser.pendingAudits : currentUser.pendingValidations}
                </div>
                <div style={{ fontSize: '10px', color: '#64748b' }}>Pending</div>
              </div>
            </div>

            <button style={{
              position: 'relative',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}>
              <Bell size={18} color="#94a3b8" />
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: '#ef4444',
                fontSize: '10px',
                fontWeight: '700',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                3
              </span>
            </button>
          </div>
        </header>

        <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
