import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Calendar, Eye, Share2, CheckCircle, Clock } from 'lucide-react'

const reports = [
  { id: 1, title: 'Q4 2025 Impact Report', type: 'Quarterly', status: 'ready', date: 'Dec 1, 2025', pages: 24 },
  { id: 2, title: 'Annual Sustainability Summary', type: 'Annual', status: 'draft', date: 'Nov 15, 2025', pages: 48 },
  { id: 3, title: 'Campus Comparison Analysis', type: 'Analytics', status: 'ready', date: 'Nov 1, 2025', pages: 16 },
  { id: 4, title: 'Student Engagement Metrics', type: 'Monthly', status: 'ready', date: 'Oct 30, 2025', pages: 12 },
]

export default function ReportsPage() {
  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '8px' }}>Reports & Documentation</h1>
        <p style={{ fontSize: '15px', color: '#94a3b8' }}>Generate and export impact reports for stakeholders</p>
      </div>

      {/* Quick Generate */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2), rgba(59, 130, 246, 0.1))', borderRadius: '20px', padding: '24px', marginBottom: '24px', border: '1px solid rgba(13, 148, 136, 0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'linear-gradient(135deg, #0d9488, #0f766e)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FileText size={28} color="white" /></div>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>One-Click Report Generator</h2>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>Automatically compile impact data into a formatted PDF report</p>
          </div>
          <button style={{ padding: '14px 24px', background: 'linear-gradient(135deg, #0d9488, #0f766e)', border: 'none', borderRadius: '12px', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}><Download size={18} /> Generate Report</button>
        </div>
      </motion.div>

      {/* Report Templates */}
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Report Templates</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {['UNDP Quarterly', 'Campus Summary', 'Student Impact', 'Best Practices'].map((template, i) => (
            <motion.div key={template} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + i * 0.05 }} style={{ padding: '20px', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.05)', textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}><FileText size={24} color="#8b5cf6" /></div>
              <div style={{ fontSize: '13px', fontWeight: '500' }}>{template}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Reports */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: 'rgba(30, 41, 59, 0.5)', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.05)', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Recent Reports</h3>
        </div>
        {reports.map((report, index) => (
          <div key={report.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px 24px', borderBottom: index < reports.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FileText size={20} color="#3b82f6" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: '500', marginBottom: '4px' }}>{report.title}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: '#64748b' }}>
                <span>{report.type}</span>
                <span>•</span>
                <span>{report.pages} pages</span>
                <span>•</span>
                <span>{report.date}</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '600', background: report.status === 'ready' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)', color: report.status === 'ready' ? '#22c55e' : '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                {report.status === 'ready' ? <CheckCircle size={12} /> : <Clock size={12} />}
                {report.status === 'ready' ? 'Ready' : 'Draft'}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Eye size={16} color="#64748b" /></button>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Download size={16} color="#64748b" /></button>
              <button style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Share2 size={16} color="#64748b" /></button>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
