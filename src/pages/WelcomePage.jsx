import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  Leaf, Droplets, Zap, Recycle, ArrowRight, 
  User, Shield, Building, Globe, Sparkles,
  Brain, Cpu, BarChart3, Award
} from 'lucide-react'

const roles = [
  { 
    id: 'student', 
    label: 'Student', 
    icon: User, 
    color: '#22c55e',
    description: 'Track actions, earn points, complete challenges',
    route: '/app'
  },
  { 
    id: 'ambassador', 
    label: 'Eco-Ambassador', 
    icon: Shield, 
    color: '#f59e0b',
    description: 'Mentor peers, review submissions, lead campus',
    route: '/app'
  },
  { 
    id: 'coordinator', 
    label: 'Campus Admin', 
    icon: Building, 
    color: '#3b82f6',
    description: 'Manage campus data, validate & generate reports',
    route: '/dashboard'
  },
  { 
    id: 'admin', 
    label: 'National Admin', 
    icon: Globe, 
    color: '#8b5cf6',
    description: 'Monitor all campuses, national analytics',
    route: '/dashboard/national'
  },
]

const features = [
  { icon: Leaf, label: 'Waste', color: '#22c55e' },
  { icon: Droplets, label: 'Water', color: '#3b82f6' },
  { icon: Zap, label: 'Energy', color: '#f59e0b' },
  { icon: Recycle, label: 'Circular', color: '#8b5cf6' },
]

const aiFeatures = [
  { icon: Brain, label: 'AI Validation', desc: 'Smart waste recognition' },
  { icon: Cpu, label: 'ML Predictions', desc: 'Trend forecasting' },
  { icon: BarChart3, label: 'Analytics', desc: 'Real-time insights' },
  { icon: Award, label: 'Gamification', desc: 'Points & rewards' },
]

export default function WelcomePage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleRoleSelect = (role) => {
    setSelectedRole(role.id)
    setIsLoading(true)
    
    setTimeout(() => {
      login(role.id)
      navigate(role.route)
    }, 500)
  }

  return (
    <div style={{
      minHeight: '100vh',
      minHeight: '100dvh',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      paddingTop: 'max(env(safe-area-inset-top), 20px)',
      paddingBottom: 'max(env(safe-area-inset-bottom), 20px)',
      position: 'relative',
      overflow: 'auto',
      WebkitOverflowScrolling: 'touch',
    }}>
      {/* Background Effects */}
      <div style={{
        position: 'fixed',
        top: '5%',
        left: '5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, rgba(13, 148, 136, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '5%',
        width: '250px',
        height: '250px',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          width: '100%',
          maxWidth: '900px',
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, #0d9488, #0f766e)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '40px',
            margin: '0 auto 20px',
            boxShadow: '0 20px 60px rgba(13, 148, 136, 0.3)',
          }}
        >
          🌱
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            fontSize: 'clamp(32px, 8vw, 48px)',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #ffffff, #94a3b8)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '8px',
            letterSpacing: '-1px',
          }}
        >
          LiFE-OS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            fontSize: 'clamp(14px, 4vw, 16px)',
            color: '#94a3b8',
            marginBottom: '12px',
          }}
        >
          Campus Resource Optimization Platform
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: 'rgba(13, 148, 136, 0.15)',
            borderRadius: '20px',
            border: '1px solid rgba(13, 148, 136, 0.3)',
            marginBottom: '24px',
          }}
        >
          <Sparkles size={14} color="#14b8a6" />
          <span style={{ fontSize: '13px', color: '#14b8a6', fontWeight: '500' }}>
            AI-Powered Sustainability
          </span>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '8px',
            marginBottom: '24px',
            padding: '0 10px',
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '12px 8px',
                  background: `${feature.color}10`,
                  borderRadius: '12px',
                  border: `1px solid ${feature.color}30`,
                }}
              >
                <Icon size={20} color={feature.color} />
                <span style={{ fontSize: '11px', color: feature.color, fontWeight: '600' }}>
                  {feature.label}
                </span>
              </motion.div>
            )
          })}
        </motion.div>

        {/* AI Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
            marginBottom: '32px',
            padding: '0 10px',
          }}
        >
          {aiFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.label}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.9 + index * 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px',
                  background: 'rgba(30, 41, 59, 0.5)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(13, 148, 136, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={18} color="#14b8a6" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'white' }}>
                    {feature.label}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    {feature.desc}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Role Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
        >
          <h2 style={{
            fontSize: '13px',
            color: '#64748b',
            marginBottom: '16px',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}>
            Select Your Role
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}>
            {roles.map((role, index) => {
              const Icon = role.icon
              const isSelected = selectedRole === role.id
              return (
                <motion.button
                  key={role.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 1.1 + index * 0.1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleRoleSelect(role)}
                  disabled={isLoading}
                  style={{
                    padding: '16px',
                    background: isSelected 
                      ? `linear-gradient(135deg, ${role.color}20, ${role.color}10)`
                      : 'rgba(30, 41, 59, 0.5)',
                    border: isSelected
                      ? `2px solid ${role.color}`
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '16px',
                    cursor: isLoading ? 'wait' : 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                    backdropFilter: 'blur(10px)',
                    opacity: isLoading && !isSelected ? 0.5 : 1,
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: `${role.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                  }}>
                    <Icon size={20} color={role.color} />
                  </div>
                  <h3 style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: 'white',
                    marginBottom: '4px',
                  }}>
                    {role.label}
                  </h3>
                  <p style={{
                    fontSize: '11px',
                    color: '#94a3b8',
                    lineHeight: '1.4',
                    marginBottom: '12px',
                  }}>
                    {role.description}
                  </p>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: role.color,
                    fontSize: '12px',
                    fontWeight: '500',
                  }}>
                    <span>{isSelected && isLoading ? 'Loading...' : 'Enter'}</span>
                    <ArrowRight size={14} />
                  </div>
                </motion.button>
              )
            })}
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          style={{
            marginTop: '32px',
            fontSize: '11px',
            color: '#475569',
          }}
        >
          PWA Prototype by Marlion Technologies
        </motion.p>
      </motion.div>
    </div>
  )
}
