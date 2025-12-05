import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Zap, Camera, MapPin, Clock, TrendingUp, 
  Lightbulb, Wind, Monitor, ChevronRight, Award, Ghost
} from 'lucide-react'

const phantomTypes = [
  { id: 'lights', label: 'Lights On', icon: Lightbulb, color: '#f59e0b', kWh: 0.1 },
  { id: 'ac', label: 'AC Running', icon: Wind, color: '#3b82f6', kWh: 1.5 },
  { id: 'computer', label: 'PCs On', icon: Monitor, color: '#8b5cf6', kWh: 0.3 },
]

const recentPatrols = [
  { id: 1, location: 'Lab 3, Ground Floor', type: 'ac', time: 'Night shift', kWh: 12, points: 30, status: 'verified' },
  { id: 2, location: 'Classroom 201', type: 'lights', time: '10 PM - 6 AM', kWh: 0.8, points: 15, status: 'pending' },
  { id: 3, location: 'Library Section B', type: 'computer', time: 'After hours', kWh: 4.5, points: 25, status: 'verified' },
]

const hostelLeaderboard = [
  { rank: 1, name: 'Hostel A', kWhSaved: 245, trend: 'up' },
  { rank: 2, name: 'Hostel C', kWhSaved: 198, trend: 'up' },
  { rank: 3, name: 'Hostel B', kWhSaved: 156, trend: 'down' },
  { rank: 4, name: 'Hostel D', kWhSaved: 134, trend: 'up' },
]

export default function EnergyPage() {
  const [selectedType, setSelectedType] = useState(null)
  const [showPatrolMode, setShowPatrolMode] = useState(false)

  return (
    <div style={{ padding: '20px' }}>
      {/* Header Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '24px',
          border: '1px solid rgba(245, 158, 11, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Zap size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700' }}>Power Patrol</h1>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>Hunt phantom loads, save energy</p>
          </div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '12px',
        }}>
          <div style={{
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b' }}>89</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>kWh Saved</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#22c55e' }}>12</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Ghosts Found</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6' }}>₹890</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Cost Saved</div>
          </div>
        </div>
      </motion.div>

      {/* Patrol Mode Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowPatrolMode(true)}
        style={{
          width: '100%',
          padding: '20px',
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          border: 'none',
          borderRadius: '16px',
          color: 'white',
          fontSize: '16px',
          fontWeight: '600',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          cursor: 'pointer',
          marginBottom: '24px',
        }}
      >
        <Ghost size={20} />
        Start Ghost Hunting
        <div style={{
          padding: '4px 10px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          fontSize: '12px',
        }}>
          +15-40 pts
        </div>
      </motion.button>

      {/* Phantom Type Selector */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ marginBottom: '24px' }}
      >
        <h2 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px', color: '#94a3b8' }}>
          What did you find?
        </h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          {phantomTypes.map((type) => {
            const Icon = type.icon
            return (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                style={{
                  flex: 1,
                  padding: '16px 12px',
                  background: selectedType === type.id ? `${type.color}20` : 'rgba(30, 41, 59, 0.5)',
                  border: selectedType === type.id ? `2px solid ${type.color}` : '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '14px',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <Icon size={24} color={type.color} style={{ margin: '0 auto 8px' }} />
                <div style={{ fontSize: '12px', fontWeight: '600', color: type.color }}>
                  {type.label}
                </div>
                <div style={{ fontSize: '10px', color: '#64748b' }}>{type.kWh} kWh/hr</div>
              </button>
            )
          })}
        </div>
      </motion.div>

      {/* Hostel Competition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '14px', fontWeight: '600' }}>Hostel Energy Wars ⚡</h2>
            <p style={{ fontSize: '11px', color: '#64748b' }}>This week's competition</p>
          </div>
          <div style={{
            padding: '4px 10px',
            background: 'rgba(239, 68, 68, 0.15)',
            borderRadius: '8px',
            fontSize: '11px',
            color: '#ef4444',
            fontWeight: '500',
          }}>
            3 days left
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {hostelLeaderboard.map((hostel, index) => (
            <div
              key={hostel.rank}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: index === 0 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                borderRadius: '10px',
                border: index === 0 ? '1px solid rgba(245, 158, 11, 0.3)' : 'none',
              }}
            >
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                background: index === 0 ? '#f59e0b' : 'rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: '700',
                color: index === 0 ? 'white' : '#64748b',
              }}>
                {hostel.rank}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500' }}>{hostel.name}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp 
                  size={14} 
                  color={hostel.trend === 'up' ? '#22c55e' : '#ef4444'}
                  style={{ transform: hostel.trend === 'down' ? 'rotate(180deg)' : 'none' }}
                />
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#f59e0b' }}>
                  {hostel.kWhSaved} kWh
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Recent Patrols */}
      <div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '16px',
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Recent Patrols</h2>
          <button style={{
            fontSize: '13px',
            color: '#f59e0b',
            background: 'none',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            cursor: 'pointer',
          }}>
            View All <ChevronRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recentPatrols.map((patrol, index) => {
            const phantomType = phantomTypes.find(t => t.id === patrol.type)
            const Icon = phantomType?.icon || Zap
            return (
              <motion.div
                key={patrol.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                style={{
                  padding: '16px',
                  background: 'rgba(30, 41, 59, 0.5)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: `${phantomType?.color}20`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={18} color={phantomType?.color} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <MapPin size={12} color="#64748b" />
                      <span style={{ fontSize: '13px', fontWeight: '500' }}>{patrol.location}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={12} color="#64748b" />
                      <span style={{ fontSize: '11px', color: '#64748b' }}>{patrol.time}</span>
                      <span style={{ fontSize: '11px', color: '#f59e0b' }}>~{patrol.kWh} kWh wasted</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      padding: '6px 10px',
                      background: 'rgba(245, 158, 11, 0.15)',
                      borderRadius: '8px',
                      marginBottom: '4px',
                    }}>
                      <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '600' }}>
                        +{patrol.points}
                      </span>
                    </div>
                    <span style={{
                      fontSize: '10px',
                      color: patrol.status === 'verified' ? '#22c55e' : '#64748b',
                      textTransform: 'uppercase',
                    }}>
                      {patrol.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Patrol Mode Modal */}
      {showPatrolMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.9)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setShowPatrolMode(false)}
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.8, 1.1, 1] }}
            transition={{ duration: 0.5 }}
            style={{
              width: '150px',
              height: '150px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px',
              boxShadow: '0 0 60px rgba(245, 158, 11, 0.5)',
            }}
          >
            <Ghost size={64} color="white" />
          </motion.div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
            Patrol Mode Active 👻
          </h2>
          <p style={{ fontSize: '14px', color: '#94a3b8', textAlign: 'center', marginBottom: '24px' }}>
            Walk around campus and look for phantom loads.<br />
            Take photos of empty rooms with devices left on.
          </p>
          <button
            onClick={() => setShowPatrolMode(false)}
            style={{
              padding: '14px 32px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              color: 'white',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            Start Hunting
          </button>
        </motion.div>
      )}
    </div>
  )
}
