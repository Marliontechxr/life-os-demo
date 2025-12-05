import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext'
import { 
  Building, Users, Search, Filter, TrendingUp, TrendingDown,
  CheckCircle, AlertTriangle, MoreVertical, Eye, Settings
} from 'lucide-react'

export default function CampusManagement() {
  const { mockData } = useApp()
  const { leaderboard } = mockData
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const campuses = leaderboard.map(c => ({
    ...c,
    status: c.score > 90 ? 'excellent' : c.score > 85 ? 'good' : 'needs-attention',
    lastActivity: '2 hours ago',
    coordinator: `Dr. ${['Sharma', 'Patel', 'Reddy', 'Kumar', 'Singh', 'Gupta', 'Verma', 'Mishra'][c.rank - 1]}`,
  }))

  const filteredCampuses = campuses.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterStatus === 'all' || c.status === filterStatus)
  )

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Campus Management</h1>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          Monitor and manage all participating campuses
        </p>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total Campuses', value: campuses.length, color: '#3b82f6' },
          { label: 'Excellent', value: campuses.filter(c => c.status === 'excellent').length, color: '#22c55e' },
          { label: 'Good', value: campuses.filter(c => c.status === 'good').length, color: '#f59e0b' },
          { label: 'Needs Attention', value: campuses.filter(c => c.status === 'needs-attention').length, color: '#ef4444' },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            style={{
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '14px',
              padding: '16px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '28px', fontWeight: '700', color: stat.color, marginBottom: '4px' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Search and Filter */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
        <div style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 16px',
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '10px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
          <Search size={18} color="#64748b" />
          <input
            type="text"
            placeholder="Search campuses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '14px',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'excellent', 'good', 'needs-attention'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              style={{
                padding: '10px 16px',
                background: filterStatus === status ? 'rgba(20, 184, 166, 0.2)' : 'rgba(30, 41, 59, 0.5)',
                border: filterStatus === status ? '1px solid rgba(20, 184, 166, 0.5)' : '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                color: filterStatus === status ? '#14b8a6' : '#94a3b8',
                fontSize: '12px',
                fontWeight: '500',
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {status === 'needs-attention' ? 'Attention' : status === 'all' ? 'All' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Campus Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          overflow: 'hidden',
        }}
      >
        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 80px',
          gap: '16px',
          padding: '16px 20px',
          background: 'rgba(255, 255, 255, 0.02)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Campus</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Students</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Score</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Status</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Last Activity</div>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', textTransform: 'uppercase' }}>Actions</div>
        </div>

        {/* Table Body */}
        {filteredCampuses.map((campus, index) => (
          <div
            key={campus.rank}
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 80px',
              gap: '16px',
              padding: '16px 20px',
              alignItems: 'center',
              borderBottom: index < filteredCampuses.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(59, 130, 246, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Building size={20} color="#3b82f6" />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>{campus.name}</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>{campus.coordinator}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Users size={14} color="#64748b" />
              <span style={{ fontSize: '13px' }}>{campus.students.toLocaleString()}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '15px', fontWeight: '700', color: '#14b8a6' }}>{campus.score}</span>
              {campus.change !== 0 && (
                <span style={{ 
                  fontSize: '11px', 
                  color: campus.change > 0 ? '#22c55e' : '#ef4444',
                  display: 'flex',
                  alignItems: 'center',
                }}>
                  {campus.change > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {Math.abs(campus.change)}
                </span>
              )}
            </div>

            <div>
              <span style={{
                padding: '4px 10px',
                background: campus.status === 'excellent' ? 'rgba(34, 197, 94, 0.15)' :
                           campus.status === 'good' ? 'rgba(245, 158, 11, 0.15)' :
                           'rgba(239, 68, 68, 0.15)',
                borderRadius: '20px',
                fontSize: '11px',
                fontWeight: '600',
                color: campus.status === 'excellent' ? '#22c55e' :
                       campus.status === 'good' ? '#f59e0b' : '#ef4444',
                textTransform: 'capitalize',
              }}>
                {campus.status === 'needs-attention' ? 'Attention' : campus.status}
              </span>
            </div>

            <div style={{ fontSize: '12px', color: '#64748b' }}>
              {campus.lastActivity}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#94a3b8',
              }}>
                <Eye size={14} />
              </button>
              <button style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#94a3b8',
              }}>
                <Settings size={14} />
              </button>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
