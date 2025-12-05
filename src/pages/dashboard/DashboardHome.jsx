import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext'
import { 
  Users, Recycle, Droplets, Zap, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Clock, ArrowUpRight, Building
} from 'lucide-react'

const StatCard = ({ title, value, change, changeType, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    style={{
      background: 'rgba(30, 41, 59, 0.5)',
      borderRadius: '20px',
      padding: '24px',
      border: '1px solid rgba(255, 255, 255, 0.05)',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '14px',
        background: `${color}20`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Icon size={24} color={color} />
      </div>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        padding: '6px 10px',
        background: changeType === 'up' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)',
        borderRadius: '8px',
      }}>
        {changeType === 'up' ? (
          <TrendingUp size={14} color="#22c55e" />
        ) : (
          <TrendingDown size={14} color="#ef4444" />
        )}
        <span style={{ 
          fontSize: '12px', 
          fontWeight: '600',
          color: changeType === 'up' ? '#22c55e' : '#ef4444',
        }}>
          {change}
        </span>
      </div>
    </div>
    <div style={{ fontSize: '28px', fontWeight: '700', marginBottom: '4px' }}>{value}</div>
    <div style={{ fontSize: '14px', color: '#64748b' }}>{title}</div>
  </motion.div>
)

export default function DashboardHome() {
  const { currentUser, mockData } = useApp()
  const { leaderboard, validationQueue } = mockData
  const isAdmin = currentUser.role === 'admin'

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>
          {isAdmin ? 'National Overview' : `${currentUser.campus} Dashboard`}
        </h1>
        <p style={{ fontSize: '15px', color: '#94a3b8' }}>
          {isAdmin ? 'Monitor all participating campuses in real-time' : 'Track your campus sustainability performance'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
        <StatCard title={isAdmin ? 'Total Campuses' : 'Active Users'} value={isAdmin ? '156' : currentUser.activeUsers?.toLocaleString()} change="+12%" changeType="up" icon={isAdmin ? Building : Users} color="#3b82f6" delay={0} />
        <StatCard title="Waste Diverted" value={isAdmin ? '45.2 Tonnes' : `${currentUser.stats?.totalWaste?.toLocaleString()}kg`} change="+8.5%" changeType="up" icon={Recycle} color="#22c55e" delay={0.1} />
        <StatCard title="Water Saved" value={isAdmin ? '2.1M Liters' : `${(currentUser.stats?.totalWater / 1000).toFixed(0)}K L`} change="+15%" changeType="up" icon={Droplets} color="#06b6d4" delay={0.2} />
        <StatCard title="Energy Saved" value={isAdmin ? '89.5 MWh' : `${currentUser.stats?.totalEnergy?.toLocaleString()} kWh`} change="+5.2%" changeType="up" icon={Zap} color="#f59e0b" delay={0.3} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600' }}>{isAdmin ? 'Campus Leaderboard' : 'Department Performance'}</h2>
            <button style={{ padding: '8px 16px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '8px', color: '#94a3b8', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>View All <ArrowUpRight size={14} /></button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {leaderboard.slice(0, 6).map((item, index) => (
              <div key={item.rank} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: index < 3 ? `rgba(${index === 0 ? '245, 158, 11' : index === 1 ? '148, 163, 184' : '205, 127, 50'}, 0.1)` : 'rgba(255, 255, 255, 0.02)', borderRadius: '12px', border: index < 3 ? `1px solid rgba(${index === 0 ? '245, 158, 11' : index === 1 ? '148, 163, 184' : '205, 127, 50'}, 0.3)` : '1px solid transparent' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: index < 3 ? `linear-gradient(135deg, ${['#f59e0b', '#94a3b8', '#cd7f32'][index]}, ${['#d97706', '#64748b', '#a0522d'][index]})` : 'rgba(255, 255, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', color: index < 3 ? 'white' : '#64748b' }}>{item.rank}</div>
                <div style={{ flex: 1 }}><div style={{ fontSize: '14px', fontWeight: '600' }}>{item.name}</div><div style={{ fontSize: '12px', color: '#64748b' }}>{item.students.toLocaleString()} students</div></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {item.change !== 0 && <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: item.change > 0 ? '#22c55e' : '#ef4444' }}>{item.change > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}<span style={{ fontSize: '12px' }}>{Math.abs(item.change)}</span></div>}
                  <div style={{ padding: '8px 14px', background: 'rgba(13, 148, 136, 0.15)', borderRadius: '8px' }}><span style={{ fontSize: '14px', fontWeight: '700', color: '#14b8a6' }}>{item.score}</span></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Pending Validation</h2>
              <div style={{ padding: '6px 12px', background: 'rgba(245, 158, 11, 0.15)', borderRadius: '8px' }}><span style={{ fontSize: '13px', fontWeight: '600', color: '#f59e0b' }}>{validationQueue.length} items</span></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {validationQueue.slice(0, 3).map((item) => (
                <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '10px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>{item.image}</div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: '13px', fontWeight: '500' }}>{item.item}</div><div style={{ fontSize: '11px', color: '#64748b' }}>{item.user}</div></div>
                  <div style={{ padding: '4px 8px', background: item.confidence > 70 ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)', borderRadius: '6px', fontSize: '11px', fontWeight: '600', color: item.confidence > 70 ? '#22c55e' : '#f59e0b' }}>{item.confidence}%</div>
                </div>
              ))}
            </div>
            <button style={{ width: '100%', marginTop: '16px', padding: '12px', background: 'rgba(139, 92, 246, 0.15)', border: '1px solid rgba(139, 92, 246, 0.3)', borderRadius: '10px', color: '#a78bfa', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Review All</button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>System Alerts</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '10px', border: '1px solid rgba(239, 68, 68, 0.2)' }}><AlertTriangle size={18} color="#ef4444" /><div style={{ flex: 1 }}><div style={{ fontSize: '12px', fontWeight: '500', color: '#ef4444' }}>Anomaly Detected</div><div style={{ fontSize: '11px', color: '#64748b' }}>Campus XYZ - unusual data pattern</div></div></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(245, 158, 11, 0.1)', borderRadius: '10px', border: '1px solid rgba(245, 158, 11, 0.2)' }}><Clock size={18} color="#f59e0b" /><div style={{ flex: 1 }}><div style={{ fontSize: '12px', fontWeight: '500', color: '#f59e0b' }}>Report Due</div><div style={{ fontSize: '11px', color: '#64748b' }}>Q4 report due in 3 days</div></div></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '10px', border: '1px solid rgba(34, 197, 94, 0.2)' }}><CheckCircle size={18} color="#22c55e" /><div style={{ flex: 1 }}><div style={{ fontSize: '12px', fontWeight: '500', color: '#22c55e' }}>Milestone Reached</div><div style={{ fontSize: '11px', color: '#64748b' }}>50,000 users achieved</div></div></div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
