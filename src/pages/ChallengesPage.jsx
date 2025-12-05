import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { Target, Clock, Star, Flame, Trophy, ChevronRight, Zap } from 'lucide-react'

export default function ChallengesPage() {
  const { mockData } = useApp()
  const { challenges } = mockData

  return (
    <div style={{ padding: '20px' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Challenges 🎯</h1>
        <p style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '24px' }}>Complete tasks to earn bonus points</p>
      </motion.div>

      {/* Daily Streak */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(245, 158, 11, 0.2))',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '24px',
          border: '1px solid rgba(239, 68, 68, 0.3)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, #ef4444, #f59e0b)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
          }}>
            🔥
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>Current Streak</div>
            <div style={{ fontSize: '28px', fontWeight: '800' }}>7 Days</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: '#64748b' }}>Best</div>
            <div style={{ fontSize: '18px', fontWeight: '700', color: '#f59e0b' }}>14 Days</div>
          </div>
        </div>
      </motion.div>

      {/* Active Challenges */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Active Challenges</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {challenges.map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              style={{
                padding: '20px',
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: challenge.type === 'streak' ? 'rgba(239, 68, 68, 0.15)' :
                               challenge.type === 'action' ? 'rgba(59, 130, 246, 0.15)' :
                               'rgba(139, 92, 246, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {challenge.type === 'streak' ? <Flame size={20} color="#ef4444" /> :
                     challenge.type === 'action' ? <Target size={20} color="#3b82f6" /> :
                     <Trophy size={20} color="#8b5cf6" />}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '2px' }}>
                      {challenge.title}
                    </h3>
                    <p style={{ fontSize: '12px', color: '#64748b' }}>{challenge.description}</p>
                  </div>
                </div>
                <div style={{
                  padding: '6px 12px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  height: 'fit-content',
                }}>
                  <Star size={12} color="#f59e0b" />
                  <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '600' }}>
                    +{challenge.reward}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div style={{ marginBottom: '8px' }}>
                <div style={{
                  height: '8px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{
                      height: '100%',
                      background: challenge.type === 'streak' ? 'linear-gradient(90deg, #ef4444, #f59e0b)' :
                                 challenge.type === 'action' ? 'linear-gradient(90deg, #3b82f6, #06b6d4)' :
                                 'linear-gradient(90deg, #8b5cf6, #d946ef)',
                      borderRadius: '4px',
                    }}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#64748b' }}>
                <span>{challenge.progress}/{challenge.target} completed</span>
                <span>{Math.round((challenge.progress / challenge.target) * 100)}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Upcoming */}
      <div>
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Coming Soon</h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{
            padding: '20px',
            background: 'rgba(30, 41, 59, 0.3)',
            borderRadius: '16px',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
            textAlign: 'center',
          }}
        >
          <Clock size={32} color="#64748b" style={{ margin: '0 auto 12px' }} />
          <p style={{ fontSize: '14px', color: '#64748b' }}>
            New weekly challenges unlock every Monday!
          </p>
        </motion.div>
      </div>
    </div>
  )
}
