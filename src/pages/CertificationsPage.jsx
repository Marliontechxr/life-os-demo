import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  GraduationCap, Award, BadgeCheck, Download, Share2,
  Calendar, Building, ExternalLink, Star, Sparkles, Lock
} from 'lucide-react'

const availableCerts = [
  { id: 1, name: 'Advanced Waste Management', points: 2000, duration: '2 hours', category: 'waste' },
  { id: 2, name: 'Energy Auditor Certification', points: 3000, duration: '3 hours', category: 'energy' },
  { id: 3, name: 'Campus Ambassador Program', points: 5000, duration: '5 hours', category: 'leadership' },
  { id: 4, name: 'Circular Economy Expert', points: 4000, duration: '4 hours', category: 'advanced' },
]

export default function CertificationsPage() {
  const { currentUser } = useApp()
  
  if (!currentUser) return null

  const earnedCerts = currentUser.certifications || []

  return (
    <div style={{ padding: '16px', paddingTop: '8px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '20px' }}
      >
        <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>
          Certifications 🎓
        </h1>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Earn verifiable credentials for your LinkedIn profile
        </p>
      </motion.div>

      {/* Stats Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(20, 184, 166, 0.1))',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '20px',
          border: '1px solid rgba(34, 197, 94, 0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#22c55e' }}>
              {earnedCerts.length}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>Earned</div>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#3b82f6' }}>
              {availableCerts.length}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>Available</div>
          </div>
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)' }} />
          <div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#f59e0b' }}>
              {currentUser.lifePoints}
            </div>
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>Points</div>
          </div>
        </div>
      </motion.div>

      {/* Earned Certifications */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BadgeCheck size={18} color="#22c55e" />
          Earned Certifications
        </h2>

        {earnedCerts.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {earnedCerts.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                style={{
                  background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(34, 197, 94, 0.05))',
                  borderRadius: '16px',
                  padding: '16px',
                  border: '1px solid rgba(34, 197, 94, 0.2)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Award size={24} color="white" />
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                        {cert.name}
                      </h3>
                      <BadgeCheck size={14} color="#22c55e" />
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                      <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Building size={10} /> {cert.issuer}
                      </span>
                      <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={10} /> {cert.date}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{
                        flex: 1,
                        padding: '8px',
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#e2e8f0',
                        fontSize: '11px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}>
                        <Download size={12} /> Download
                      </button>
                      <button style={{
                        flex: 1,
                        padding: '8px',
                        background: 'rgba(59, 130, 246, 0.2)',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#60a5fa',
                        fontSize: '11px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                      }}>
                        <ExternalLink size={12} /> Add to LinkedIn
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div style={{
            padding: '24px',
            background: 'rgba(30, 41, 59, 0.5)',
            borderRadius: '16px',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.05)',
          }}>
            <GraduationCap size={32} color="#64748b" style={{ marginBottom: '12px' }} />
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>
              Complete courses to earn your first certification!
            </p>
          </div>
        )}
      </div>

      {/* Available Certifications */}
      <div>
        <h2 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Star size={18} color="#f59e0b" />
          Available Certifications
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {availableCerts.map((cert, index) => {
            const canUnlock = currentUser.lifePoints >= cert.points
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                style={{
                  background: 'rgba(30, 41, 59, 0.5)',
                  borderRadius: '16px',
                  padding: '16px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  opacity: canUnlock ? 1 : 0.7,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: canUnlock 
                      ? 'linear-gradient(135deg, #f59e0b, #d97706)'
                      : 'rgba(100, 116, 139, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    {canUnlock ? (
                      <GraduationCap size={22} color="white" />
                    ) : (
                      <Lock size={20} color="#64748b" />
                    )}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'white', marginBottom: '4px' }}>
                      {cert.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ fontSize: '11px', color: '#64748b' }}>
                        {cert.duration}
                      </span>
                      <span style={{ 
                        fontSize: '11px', 
                        color: canUnlock ? '#22c55e' : '#f59e0b',
                        fontWeight: '600',
                      }}>
                        {cert.points} points
                      </span>
                    </div>
                  </div>

                  <button style={{
                    padding: '8px 16px',
                    background: canUnlock 
                      ? 'linear-gradient(135deg, #14b8a6, #0d9488)'
                      : 'rgba(100, 116, 139, 0.3)',
                    border: 'none',
                    borderRadius: '8px',
                    color: canUnlock ? 'white' : '#64748b',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: canUnlock ? 'pointer' : 'not-allowed',
                  }}>
                    {canUnlock ? 'Start' : 'Locked'}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
