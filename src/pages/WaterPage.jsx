import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Droplets, Camera, MapPin, AlertTriangle, Check, 
  Clock, TrendingUp, Award, Plus, ChevronRight
} from 'lucide-react'

const leakTypes = [
  { id: 'drip', label: 'Drip', severity: 'low', color: '#22c55e', points: 15 },
  { id: 'stream', label: 'Stream', severity: 'medium', color: '#f59e0b', points: 25 },
  { id: 'flood', label: 'Flood', severity: 'high', color: '#ef4444', points: 40 },
]

const recentReports = [
  { id: 1, location: 'Boys Hostel Block A', type: 'stream', status: 'fixed', time: '2h ago', points: 25 },
  { id: 2, location: 'Library Ground Floor', type: 'drip', status: 'pending', time: '5h ago', points: 15 },
  { id: 3, location: 'Cafeteria Washroom', type: 'flood', status: 'fixed', time: '1d ago', points: 40 },
]

export default function WaterPage() {
  const [showReportModal, setShowReportModal] = useState(false)
  const [selectedType, setSelectedType] = useState(null)

  return (
    <div style={{ padding: '20px' }}>
      {/* Header Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(59, 130, 246, 0.05))',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '24px',
          border: '1px solid rgba(59, 130, 246, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Droplets size={24} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700' }}>Leak Hunter</h1>
            <p style={{ fontSize: '13px', color: '#94a3b8' }}>Report water wastage, earn rewards</p>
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
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#3b82f6' }}>1,250</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Liters Saved</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#22c55e' }}>8</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Reports Filed</div>
          </div>
          <div style={{
            padding: '16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '24px', fontWeight: '700', color: '#f59e0b' }}>92%</div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>Fix Rate</div>
          </div>
        </div>
      </motion.div>

      {/* Report Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setShowReportModal(true)}
        style={{
          width: '100%',
          padding: '20px',
          background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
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
        <Camera size={20} />
        Report a Leak
        <div style={{
          padding: '4px 10px',
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          fontSize: '12px',
        }}>
          +15-40 pts
        </div>
      </motion.button>

      {/* Vigilance Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '600' }}>Campus Vigilance Score</h2>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#22c55e',
            fontSize: '12px',
          }}>
            <TrendingUp size={14} />
            +5% this week
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: `conic-gradient(#22c55e 0% 87%, rgba(255, 255, 255, 0.1) 87% 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: '#1e293b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ fontSize: '20px', fontWeight: '700', color: '#22c55e' }}>87</span>
            </div>
          </div>
          <div>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px' }}>
              Your campus actively monitors and fixes water issues. Keep reporting!
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{
                padding: '4px 8px',
                background: 'rgba(34, 197, 94, 0.15)',
                borderRadius: '6px',
                fontSize: '11px',
                color: '#22c55e',
              }}>
                12 Active Reporters
              </span>
              <span style={{
                padding: '4px 8px',
                background: 'rgba(59, 130, 246, 0.15)',
                borderRadius: '6px',
                fontSize: '11px',
                color: '#3b82f6',
              }}>
                5 Fixed Today
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Recent Reports */}
      <div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '16px',
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Recent Reports</h2>
          <button style={{
            fontSize: '13px',
            color: '#3b82f6',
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
          {recentReports.map((report, index) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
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
                  background: report.type === 'drip' ? 'rgba(34, 197, 94, 0.15)' :
                             report.type === 'stream' ? 'rgba(245, 158, 11, 0.15)' :
                             'rgba(239, 68, 68, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Droplets size={18} color={
                    report.type === 'drip' ? '#22c55e' :
                    report.type === 'stream' ? '#f59e0b' : '#ef4444'
                  } />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <MapPin size={12} color="#64748b" />
                    <span style={{ fontSize: '13px', fontWeight: '500' }}>{report.location}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Clock size={12} color="#64748b" />
                    <span style={{ fontSize: '11px', color: '#64748b' }}>{report.time}</span>
                    <span style={{
                      padding: '2px 8px',
                      background: report.status === 'fixed' ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                      borderRadius: '4px',
                      fontSize: '10px',
                      fontWeight: '600',
                      color: report.status === 'fixed' ? '#22c55e' : '#f59e0b',
                      textTransform: 'uppercase',
                    }}>
                      {report.status}
                    </span>
                  </div>
                </div>
                <div style={{
                  padding: '6px 10px',
                  background: 'rgba(59, 130, 246, 0.15)',
                  borderRadius: '8px',
                }}>
                  <span style={{ fontSize: '12px', color: '#3b82f6', fontWeight: '600' }}>
                    +{report.points}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            alignItems: 'flex-end',
            zIndex: 1000,
          }}
          onClick={() => setShowReportModal(false)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              background: '#1e293b',
              borderRadius: '24px 24px 0 0',
              padding: '24px',
              paddingBottom: 'calc(24px + env(safe-area-inset-bottom))',
            }}
          >
            <div style={{
              width: '40px',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '2px',
              margin: '0 auto 20px',
            }} />

            <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>
              Report Water Leak
            </h2>
            <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '20px' }}>
              Select severity level and take a photo
            </p>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              {leakTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  style={{
                    flex: 1,
                    padding: '16px 12px',
                    background: selectedType === type.id ? `${type.color}20` : 'rgba(255, 255, 255, 0.05)',
                    border: selectedType === type.id ? `2px solid ${type.color}` : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    textAlign: 'center',
                  }}
                >
                  <AlertTriangle size={20} color={type.color} style={{ margin: '0 auto 8px' }} />
                  <div style={{ fontSize: '13px', fontWeight: '600', color: type.color }}>
                    {type.label}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>+{type.points} pts</div>
                </button>
              ))}
            </div>

            <button
              style={{
                width: '100%',
                padding: '16px',
                background: selectedType ? 'linear-gradient(135deg, #3b82f6, #2563eb)' : 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '15px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: selectedType ? 'pointer' : 'not-allowed',
                opacity: selectedType ? 1 : 0.5,
              }}
            >
              <Camera size={18} />
              Take Photo & Submit
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
