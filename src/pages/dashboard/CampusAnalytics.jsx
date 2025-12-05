import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Calendar, Download } from 'lucide-react'

export default function CampusAnalytics() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Campus Analytics</h1>
        <p style={{ fontSize: '15px', color: '#94a3b8' }}>Deep dive into performance metrics and trends</p>
      </div>

      {/* Time Range */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        {['7 Days', '30 Days', '90 Days', 'Year'].map((range, i) => (
          <button key={range} style={{ padding: '10px 20px', background: i === 1 ? 'rgba(13, 148, 136, 0.2)' : 'rgba(30, 41, 59, 0.5)', border: i === 1 ? '1px solid rgba(13, 148, 136, 0.5)' : '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '10px', color: i === 1 ? '#14b8a6' : '#94a3b8', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>{range}</button>
        ))}
        <button style={{ marginLeft: 'auto', padding: '10px 20px', background: 'rgba(30, 41, 59, 0.5)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '10px', color: '#94a3b8', fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Download size={14} /> Export</button>
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', marginBottom: '24px' }}>
        {/* Waste Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Waste Diversion Trend</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#22c55e', fontSize: '13px' }}><TrendingUp size={14} /> +12%</div>
          </div>
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '20px 0' }}>
            {[65, 72, 68, 85, 78, 92, 88, 95, 89, 98, 94, 100].map((h, i) => (
              <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ delay: 0.1 + i * 0.05 }} style={{ flex: 1, background: 'linear-gradient(180deg, #22c55e, #16a34a)', borderRadius: '4px 4px 0 0', opacity: 0.3 + (h / 100) * 0.7 }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b' }}>
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
          </div>
        </motion.div>

        {/* Resource Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Resource Breakdown</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '160px', height: '160px', borderRadius: '50%', background: `conic-gradient(#22c55e 0% 45%, #3b82f6 45% 70%, #f59e0b 70% 85%, #8b5cf6 85% 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: '#1e293b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <div style={{ fontSize: '24px', fontWeight: '700' }}>89%</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>Efficiency</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {[{ label: 'Waste', value: '45%', color: '#22c55e' }, { label: 'Water', value: '25%', color: '#3b82f6' }, { label: 'Energy', value: '15%', color: '#f59e0b' }, { label: 'Circular', value: '15%', color: '#8b5cf6' }].map((item) => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: item.color }} />
                  <span style={{ fontSize: '13px', flex: 1 }}>{item.label}</span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: item.color }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Heatmap */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', padding: '24px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>Activity Heatmap</h3>
        <div style={{ display: 'flex', gap: '4px' }}>
          {Array.from({ length: 52 }, (_, week) => (
            <div key={week} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {Array.from({ length: 7 }, (_, day) => {
                const intensity = Math.random()
                return <div key={day} style={{ width: '12px', height: '12px', borderRadius: '3px', background: intensity > 0.7 ? '#22c55e' : intensity > 0.4 ? 'rgba(34, 197, 94, 0.5)' : intensity > 0.2 ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255, 255, 255, 0.05)' }} />
              })}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', justifyContent: 'flex-end' }}>
          <span style={{ fontSize: '11px', color: '#64748b' }}>Less</span>
          {[0.1, 0.3, 0.5, 0.7, 1].map((o, i) => <div key={i} style={{ width: '12px', height: '12px', borderRadius: '3px', background: `rgba(34, 197, 94, ${o})` }} />)}
          <span style={{ fontSize: '11px', color: '#64748b' }}>More</span>
        </div>
      </motion.div>
    </div>
  )
}
