import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext'
import { 
  Globe, Users, Building, TrendingUp, TrendingDown,
  Recycle, Droplets, Zap, Brain, AlertTriangle, 
  CheckCircle, BarChart3, Map, Award
} from 'lucide-react'

export default function NationalDashboard() {
  const { currentUser, mockData } = useApp()
  const { leaderboard } = mockData

  const stats = currentUser?.stats || {}

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700' }}>National Overview</h1>
          <span style={{
            padding: '4px 12px',
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            borderRadius: '20px',
            fontSize: '11px',
            fontWeight: '600',
            color: 'white',
          }}>
            Admin Access
          </span>
        </div>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          Real-time monitoring across all participating campuses
        </p>
      </div>

      {/* Key Metrics */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '16px', 
        marginBottom: '24px' 
      }}>
        {[
          { label: 'Total Campuses', value: '156', icon: Building, color: '#3b82f6', change: '+12 this month' },
          { label: 'Active Users', value: '125K', icon: Users, color: '#22c55e', change: '+8.5% growth' },
          { label: 'Waste Diverted', value: '45.2 T', icon: Recycle, color: '#14b8a6', change: '+12% vs target' },
          { label: 'AI Validations', value: '45K', icon: Brain, color: '#8b5cf6', change: '94.2% accuracy' },
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '16px',
                padding: '20px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: `${stat.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Icon size={22} color={stat.color} />
                </div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>{stat.value}</div>
              <div style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '4px' }}>{stat.label}</div>
              <div style={{ fontSize: '11px', color: '#22c55e' }}>{stat.change}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {/* Campus Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: 'rgba(30, 41, 59, 0.5)',
            borderRadius: '16px',
            padding: '20px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Campus Rankings</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Efficiency', 'Vigilance', 'Overall'].map((tab, i) => (
                <button key={tab} style={{
                  padding: '6px 12px',
                  background: i === 2 ? 'rgba(20, 184, 166, 0.2)' : 'transparent',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '6px',
                  color: i === 2 ? '#14b8a6' : '#64748b',
                  fontSize: '11px',
                  cursor: 'pointer',
                }}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {leaderboard.map((campus, index) => (
              <div
                key={campus.rank}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px',
                  background: index < 3 
                    ? `rgba(${index === 0 ? '245, 158, 11' : index === 1 ? '148, 163, 184' : '205, 127, 50'}, 0.1)` 
                    : 'rgba(255, 255, 255, 0.02)',
                  borderRadius: '10px',
                  border: index < 3 
                    ? `1px solid rgba(${index === 0 ? '245, 158, 11' : index === 1 ? '148, 163, 184' : '205, 127, 50'}, 0.3)` 
                    : '1px solid transparent',
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: index < 3 
                    ? `linear-gradient(135deg, ${['#f59e0b', '#94a3b8', '#cd7f32'][index]}, ${['#d97706', '#64748b', '#a0522d'][index]})`
                    : 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: index < 3 ? 'white' : '#64748b',
                }}>
                  {campus.rank}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: '600' }}>{campus.name}</div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>{campus.students.toLocaleString()} students</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#14b8a6' }}>{campus.score}</div>
                  <div style={{ fontSize: '10px', color: campus.change > 0 ? '#22c55e' : campus.change < 0 ? '#ef4444' : '#64748b' }}>
                    {campus.change > 0 ? `↑${campus.change}` : campus.change < 0 ? `↓${Math.abs(campus.change)}` : '—'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* AI Health */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.1))',
              borderRadius: '16px',
              padding: '20px',
              border: '1px solid rgba(139, 92, 246, 0.2)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Brain size={20} color="#a78bfa" />
              <span style={{ fontSize: '14px', fontWeight: '600' }}>AI System Health</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <div style={{ fontSize: '22px', fontWeight: '700', color: '#22c55e' }}>94.2%</div>
                <div style={{ fontSize: '10px', color: '#94a3b8' }}>Accuracy</div>
              </div>
              <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <div style={{ fontSize: '22px', fontWeight: '700', color: '#3b82f6' }}>45ms</div>
                <div style={{ fontSize: '10px', color: '#94a3b8' }}>Avg Response</div>
              </div>
            </div>
          </motion.div>

          {/* Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '16px',
              padding: '20px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
            }}
          >
            <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>System Alerts</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                padding: '10px', 
                background: 'rgba(239, 68, 68, 0.1)', 
                borderRadius: '8px',
                border: '1px solid rgba(239, 68, 68, 0.2)',
              }}>
                <AlertTriangle size={16} color="#ef4444" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#ef4444' }}>Anomaly Detected</div>
                  <div style={{ fontSize: '10px', color: '#94a3b8' }}>NIT Warangal - data spike</div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '10px', 
                padding: '10px', 
                background: 'rgba(34, 197, 94, 0.1)', 
                borderRadius: '8px',
                border: '1px solid rgba(34, 197, 94, 0.2)',
              }}>
                <CheckCircle size={16} color="#22c55e" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '11px', fontWeight: '600', color: '#22c55e' }}>Milestone</div>
                  <div style={{ fontSize: '10px', color: '#94a3b8' }}>100K users reached!</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
