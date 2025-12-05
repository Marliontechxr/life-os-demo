import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext'
import { CheckCircle, XCircle, AlertCircle, Eye, Filter, Search, Sparkles, ChevronDown } from 'lucide-react'

export default function ValidationPage() {
  const { mockData } = useApp()
  const { validationQueue } = mockData
  const [filter, setFilter] = useState('all')

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Validation Queue</h1>
        <p style={{ fontSize: '15px', color: '#94a3b8' }}>Review and validate student submissions using AI assistance</p>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <Search size={18} color="#64748b" />
          <input type="text" placeholder="Search submissions..." style={{ flex: 1, background: 'none', border: 'none', color: 'white', fontSize: '14px', outline: 'none' }} />
        </div>
        <button style={{ padding: '12px 20px', background: 'rgba(30, 41, 59, 0.5)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '12px', color: '#94a3b8', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <Filter size={16} /> Filter <ChevronDown size={14} />
        </button>
      </div>

      {/* Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Total Pending', value: validationQueue.length, color: '#f59e0b' },
          { label: 'High Confidence', value: validationQueue.filter(i => i.confidence > 80).length, color: '#22c55e' },
          { label: 'Needs Review', value: validationQueue.filter(i => i.confidence <= 80 && i.confidence > 50).length, color: '#3b82f6' },
          { label: 'Flagged', value: validationQueue.filter(i => i.confidence <= 50).length, color: '#ef4444' },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ padding: '20px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: stat.color, marginBottom: '4px' }}>{stat.value}</div>
            <div style={{ fontSize: '13px', color: '#64748b' }}>{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.05)', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 150px 120px 100px 140px', gap: '16px', padding: '16px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', background: 'rgba(255, 255, 255, 0.02)' }}>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>PREVIEW</div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>SUBMISSION</div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>CAMPUS</div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>TYPE</div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>AI SCORE</div>
          <div style={{ fontSize: '12px', color: '#64748b', fontWeight: '600' }}>ACTIONS</div>
        </div>

        {/* Rows */}
        {validationQueue.map((item, index) => (
          <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + index * 0.05 }} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 150px 120px 100px 140px', gap: '16px', padding: '16px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.03)', alignItems: 'center' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>{item.image}</div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>{item.item}</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>by {item.user}</div>
            </div>
            <div style={{ fontSize: '13px', color: '#94a3b8' }}>{item.campus}</div>
            <div>
              <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600', textTransform: 'uppercase', background: item.type === 'waste' ? 'rgba(34, 197, 94, 0.15)' : item.type === 'water' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: item.type === 'waste' ? '#22c55e' : item.type === 'water' ? '#3b82f6' : '#f59e0b' }}>
                {item.type}
              </span>
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={14} color={item.confidence > 80 ? '#22c55e' : item.confidence > 60 ? '#f59e0b' : '#ef4444'} />
                <span style={{ fontSize: '14px', fontWeight: '600', color: item.confidence > 80 ? '#22c55e' : item.confidence > 60 ? '#f59e0b' : '#ef4444' }}>{item.confidence}%</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(34, 197, 94, 0.15)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><CheckCircle size={16} color="#22c55e" /></button>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.15)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><XCircle size={16} color="#ef4444" /></button>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Eye size={16} color="#64748b" /></button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bulk Actions */}
      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '13px', color: '#64748b' }}>Showing {validationQueue.length} items</div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ padding: '10px 20px', background: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '10px', color: '#22c55e', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Auto-Approve High Confidence</button>
          <button style={{ padding: '10px 20px', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '10px', color: '#ef4444', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>Flag Anomalies</button>
        </div>
      </div>
    </div>
  )
}
