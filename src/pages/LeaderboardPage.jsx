import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { Trophy, TrendingUp, TrendingDown, Minus, Medal, Crown, ChevronRight } from 'lucide-react'

export default function LeaderboardPage() {
  const { mockData, currentUser } = useApp()
  const { leaderboard } = mockData

  return (
    <div style={{ padding: '20px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '24px' }}
      >
        <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
          Campus Rankings 🏆
        </h1>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          National Zero Waste League
        </p>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          gap: '12px',
          marginBottom: '32px',
          padding: '20px 0',
        }}
      >
        {/* 2nd Place */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #94a3b8, #64748b)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 8px',
            fontSize: '28px',
            boxShadow: '0 8px 24px rgba(148, 163, 184, 0.3)',
          }}>
            🥈
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '2px' }}>
            {leaderboard[1].name}
          </div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>{leaderboard[1].score} pts</div>
          <div style={{
            marginTop: '12px',
            width: '80px',
            height: '60px',
            background: 'linear-gradient(180deg, rgba(148, 163, 184, 0.3), rgba(148, 163, 184, 0.1))',
            borderRadius: '12px 12px 0 0',
          }} />
        </div>

        {/* 1st Place */}
        <div style={{ textAlign: 'center' }}>
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 8px',
              fontSize: '36px',
              boxShadow: '0 12px 32px rgba(245, 158, 11, 0.4)',
              position: 'relative',
            }}
          >
            <Crown size={24} color="white" style={{ position: 'absolute', top: '-12px' }} />
            🥇
          </motion.div>
          <div style={{ fontSize: '14px', fontWeight: '700', marginBottom: '2px' }}>
            {leaderboard[0].name}
          </div>
          <div style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '600' }}>
            {leaderboard[0].score} pts
          </div>
          <div style={{
            marginTop: '12px',
            width: '90px',
            height: '80px',
            background: 'linear-gradient(180deg, rgba(245, 158, 11, 0.3), rgba(245, 158, 11, 0.1))',
            borderRadius: '12px 12px 0 0',
          }} />
        </div>

        {/* 3rd Place */}
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #cd7f32, #a0522d)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 8px',
            fontSize: '28px',
            boxShadow: '0 8px 24px rgba(205, 127, 50, 0.3)',
          }}>
            🥉
          </div>
          <div style={{ fontSize: '13px', fontWeight: '600', marginBottom: '2px' }}>
            {leaderboard[2].name}
          </div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>{leaderboard[2].score} pts</div>
          <div style={{
            marginTop: '12px',
            width: '80px',
            height: '40px',
            background: 'linear-gradient(180deg, rgba(205, 127, 50, 0.3), rgba(205, 127, 50, 0.1))',
            borderRadius: '12px 12px 0 0',
          }} />
        </div>
      </motion.div>

      {/* Your Campus */}
      {currentUser.campus && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2), rgba(13, 148, 136, 0.05))',
            borderRadius: '16px',
            padding: '16px',
            marginBottom: '24px',
            border: '1px solid rgba(13, 148, 136, 0.3)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'rgba(13, 148, 136, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              fontWeight: '700',
              color: '#14b8a6',
            }}>
              #4
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>{currentUser.campus}</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Your Campus</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#14b8a6' }}>89.2</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#22c55e', fontSize: '11px' }}>
                <TrendingUp size={12} />
                +2 ranks
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Full Leaderboard */}
      <div>
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>All Campuses</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {leaderboard.map((campus, index) => (
            <motion.div
              key={campus.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px',
                background: campus.name === currentUser.campus 
                  ? 'rgba(13, 148, 136, 0.1)' 
                  : 'rgba(30, 41, 59, 0.5)',
                borderRadius: '12px',
                border: campus.name === currentUser.campus 
                  ? '1px solid rgba(13, 148, 136, 0.3)' 
                  : '1px solid rgba(255, 255, 255, 0.03)',
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: index < 3 
                  ? `${['#f59e0b', '#94a3b8', '#cd7f32'][index]}20`
                  : 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '13px',
                fontWeight: '700',
                color: index < 3 
                  ? ['#f59e0b', '#94a3b8', '#cd7f32'][index]
                  : '#64748b',
              }}>
                {campus.rank}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500' }}>{campus.name}</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>
                  {campus.students.toLocaleString()} students
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {campus.change > 0 ? (
                  <TrendingUp size={14} color="#22c55e" />
                ) : campus.change < 0 ? (
                  <TrendingDown size={14} color="#ef4444" />
                ) : (
                  <Minus size={14} color="#64748b" />
                )}
                <span style={{ fontSize: '14px', fontWeight: '600' }}>{campus.score}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
