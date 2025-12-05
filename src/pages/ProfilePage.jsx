import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  User, Settings, Award, Trophy, TrendingUp, 
  ChevronRight, Shield, Star, Zap, Edit2, Share2,
  Linkedin, ExternalLink
} from 'lucide-react'

export default function ProfilePage() {
  const { currentUser } = useApp()

  return (
    <div style={{ padding: '20px' }}>
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2), rgba(59, 130, 246, 0.1))',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <button style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: 'rgba(255, 255, 255, 0.1)',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}>
          <Settings size={18} color="#94a3b8" />
        </button>

        {/* Avatar */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, #0d9488, #0f766e)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          margin: '0 auto 16px',
          position: 'relative',
        }}>
          {currentUser.avatar}
          {currentUser.verified && (
            <div style={{
              position: 'absolute',
              bottom: '-4px',
              right: '-4px',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: '#22c55e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Shield size={12} color="white" />
            </div>
          )}
        </div>

        <h1 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>
          {currentUser.name}
        </h1>
        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>
          {currentUser.department} • {currentUser.campus}
        </p>

        {/* Trust Score */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          marginBottom: '20px',
        }}>
          <Star size={14} color="#f59e0b" />
          <span style={{ fontSize: '13px', color: '#f59e0b', fontWeight: '600' }}>
            Trust Score: {currentUser.trustScore}/100
          </span>
        </div>

        {/* Stats */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '8px',
        }}>
          <div style={{ padding: '12px 8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: '#14b8a6' }}>{currentUser.lifePoints?.toLocaleString()}</div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>Points</div>
          </div>
          <div style={{ padding: '12px 8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: '#f59e0b' }}>Lv.{currentUser.level}</div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>Level</div>
          </div>
          <div style={{ padding: '12px 8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: '#22c55e' }}>#{currentUser.rank}</div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>Rank</div>
          </div>
          <div style={{ padding: '12px 8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '12px' }}>
            <div style={{ fontSize: '18px', fontWeight: '700', color: '#ef4444' }}>{currentUser.streak}🔥</div>
            <div style={{ fontSize: '10px', color: '#64748b' }}>Streak</div>
          </div>
        </div>
      </motion.div>

      {/* Impact Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <h2 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '16px', color: '#94a3b8' }}>
          Your Impact
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(34, 197, 94, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              ♻️
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700' }}>{currentUser.stats?.wasteRecycled}kg</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>Waste Recycled</div>
            </div>
          </div>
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
              💧
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700' }}>{currentUser.stats?.waterSaved}L</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>Water Saved</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              ⚡
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700' }}>{currentUser.stats?.energySaved}kWh</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>Energy Saved</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(139, 92, 246, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              🔄
            </div>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '700' }}>{currentUser.stats?.itemsTraded}</div>
              <div style={{ fontSize: '11px', color: '#64748b' }}>Items Traded</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '20px',
          marginBottom: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '14px', fontWeight: '600', color: '#94a3b8' }}>Badges</h2>
          <span style={{ fontSize: '12px', color: '#64748b' }}>{currentUser.badges?.length}/12</span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {currentUser.badges?.map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              style={{
                padding: '8px 14px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))',
                borderRadius: '20px',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Award size={14} color="#f59e0b" />
              <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '500' }}>{badge}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
      >
        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '16px',
          background: 'rgba(30, 41, 59, 0.5)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(59, 130, 246, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Linkedin size={18} color="#3b82f6" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: 'white' }}>Add to LinkedIn</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Share your green credentials</div>
          </div>
          <ChevronRight size={18} color="#64748b" />
        </button>

        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '16px',
          background: 'rgba(30, 41, 59, 0.5)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(139, 92, 246, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Share2 size={18} color="#8b5cf6" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: 'white' }}>Generate Impact Card</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Share on Instagram/WhatsApp</div>
          </div>
          <ChevronRight size={18} color="#64748b" />
        </button>

        <button style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '16px',
          background: 'rgba(30, 41, 59, 0.5)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '12px',
          cursor: 'pointer',
          width: '100%',
          textAlign: 'left',
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'rgba(34, 197, 94, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <ExternalLink size={18} color="#22c55e" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '500', color: 'white' }}>Export AICTE Report</div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Activity points for your degree</div>
          </div>
          <ChevronRight size={18} color="#64748b" />
        </button>
      </motion.div>
    </div>
  )
}
