import React from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { Gift, Coffee, ShoppingBag, Briefcase, Star, ChevronRight, Sparkles } from 'lucide-react'

const categories = [
  { id: 'all', label: 'All', icon: Star },
  { id: 'food', label: 'Food & Drink', icon: Coffee },
  { id: 'personal', label: 'Personal Care', icon: ShoppingBag },
  { id: 'career', label: 'Career', icon: Briefcase },
]

export default function RewardsPage() {
  const { mockData, currentUser } = useApp()
  const { rewards } = mockData
  const [activeCategory, setActiveCategory] = React.useState('all')

  const filteredRewards = activeCategory === 'all' 
    ? rewards 
    : rewards.filter(r => r.category === activeCategory)

  return (
    <div style={{ padding: '20px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))',
          borderRadius: '24px',
          padding: '24px',
          marginBottom: '24px',
          border: '1px solid rgba(245, 158, 11, 0.2)',
          textAlign: 'center',
        }}
      >
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px',
          fontSize: '32px',
        }}>
          🎁
        </div>
        <h1 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>
          Reward Store
        </h1>
        <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>
          Redeem your LiFE Points for real rewards
        </p>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '12px 24px',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
        }}>
          <span style={{ fontSize: '24px' }}>🍃</span>
          <span style={{ fontSize: '24px', fontWeight: '700', color: '#14b8a6' }}>
            {currentUser.lifePoints?.toLocaleString()}
          </span>
          <span style={{ fontSize: '14px', color: '#64748b' }}>Available</span>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '8px',
          marginBottom: '20px',
        }}
        className="no-scrollbar"
      >
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                flexShrink: 0,
                padding: '10px 16px',
                background: activeCategory === cat.id ? 'rgba(245, 158, 11, 0.2)' : 'rgba(30, 41, 59, 0.5)',
                border: activeCategory === cat.id ? '1px solid rgba(245, 158, 11, 0.5)' : '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
              }}
            >
              <Icon size={14} color={activeCategory === cat.id ? '#f59e0b' : '#64748b'} />
              <span style={{ 
                fontSize: '13px', 
                color: activeCategory === cat.id ? '#f59e0b' : '#94a3b8',
                fontWeight: activeCategory === cat.id ? '600' : '500',
              }}>
                {cat.label}
              </span>
            </button>
          )
        })}
      </motion.div>

      {/* Rewards Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredRewards.map((reward, index) => {
          const canAfford = currentUser.lifePoints >= reward.points
          return (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '16px',
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '16px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                opacity: canAfford ? 1 : 0.6,
              }}
            >
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
              }}>
                {reward.image}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>
                  {reward.title}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>
                  {reward.brand}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '16px' }}>🍃</span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: '#14b8a6' }}>
                    {reward.points}
                  </span>
                </div>
              </div>
              <button
                disabled={!canAfford}
                style={{
                  padding: '10px 16px',
                  background: canAfford ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: canAfford ? 'pointer' : 'not-allowed',
                }}
              >
                {canAfford ? 'Redeem' : 'Locked'}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Earn More Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          marginTop: '24px',
          padding: '20px',
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.05))',
          borderRadius: '16px',
          border: '1px solid rgba(139, 92, 246, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Sparkles size={24} color="#8b5cf6" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>Need More Points?</div>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>Complete daily challenges to earn faster</div>
          </div>
          <ChevronRight size={18} color="#8b5cf6" />
        </div>
      </motion.div>
    </div>
  )
}
