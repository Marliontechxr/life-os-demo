import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  Camera, Droplets, Zap, ShoppingBag, Trophy, Gift,
  Target, TrendingUp, Flame, ChevronRight, Star,
  Sparkles, Award, BookOpen, Brain, Cpu, GraduationCap,
  BadgeCheck, Lightbulb
} from 'lucide-react'

const quickActions = [
  { icon: Camera, label: 'Scan', color: '#22c55e', path: '/app/scan', bg: 'linear-gradient(135deg, #22c55e, #16a34a)' },
  { icon: Droplets, label: 'Water', color: '#3b82f6', path: '/app/water', bg: 'linear-gradient(135deg, #3b82f6, #2563eb)' },
  { icon: Zap, label: 'Energy', color: '#f59e0b', path: '/app/energy', bg: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { icon: ShoppingBag, label: 'Market', color: '#8b5cf6', path: '/app/market', bg: 'linear-gradient(135deg, #8b5cf6, #7c3aed)' },
]

const moreActions = [
  { icon: Trophy, label: 'Leaderboard', path: '/app/leaderboard', color: '#f59e0b' },
  { icon: Gift, label: 'Rewards', path: '/app/rewards', color: '#ec4899' },
  { icon: Target, label: 'Challenges', path: '/app/challenges', color: '#06b6d4' },
  { icon: BookOpen, label: 'Learn', path: '/app/learn', color: '#8b5cf6' },
  { icon: GraduationCap, label: 'Certifications', path: '/app/certifications', color: '#22c55e' },
  { icon: Brain, label: 'AI Insights', path: '/app/insights', color: '#14b8a6' },
]

export default function HomePage() {
  const { currentUser, mockData } = useApp()
  const { activities, challenges, aiInsights } = mockData

  if (!currentUser) return null

  const levelProgress = ((currentUser.lifePoints % 500) / 500) * 100

  return (
    <div style={{ padding: '16px', paddingTop: '8px' }}>
      {/* Welcome Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.2), rgba(13, 148, 136, 0.05))',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '20px',
          border: '1px solid rgba(13, 148, 136, 0.2)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle, rgba(13, 148, 136, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Flame size={14} color="#f59e0b" />
            <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: '600' }}>
              {currentUser.streak} Day Streak
            </span>
          </div>
          
          <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>
            Hey, {currentUser.name.split(' ')[0]}! 👋
          </h1>
          <p style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '16px' }}>
            Ready to make an impact today?
          </p>

          {/* Level Progress */}
          <div style={{ marginBottom: '12px' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '8px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: '700',
                }}>
                  {currentUser.level}
                </div>
                <span style={{ fontSize: '13px', fontWeight: '600' }}>Level {currentUser.level}</span>
              </div>
              <span style={{ fontSize: '11px', color: '#64748b' }}>
                {500 - (currentUser.lifePoints % 500)} pts to next
              </span>
            </div>
            <div style={{
              height: '6px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '3px',
              overflow: 'hidden',
            }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #14b8a6, #22c55e)',
                  borderRadius: '3px',
                }}
              />
            </div>
          </div>

          {/* Stats Row */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '8px',
            marginTop: '12px',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#22c55e' }}>
                {currentUser.stats?.wasteRecycled}kg
              </div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Recycled</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#3b82f6' }}>
                {currentUser.stats?.waterSaved}L
              </div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Water</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#f59e0b' }}>
                {currentUser.stats?.energySaved}kWh
              </div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Energy</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#14b8a6' }}>
                #{currentUser.rank}
              </div>
              <div style={{ fontSize: '10px', color: '#64748b' }}>Rank</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* AI Insight Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.1))',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '20px',
          border: '1px solid rgba(139, 92, 246, 0.2)',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '12px',
        }}
      >
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Brain size={20} color="white" />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#a78bfa' }}>AI Insight</span>
            <Sparkles size={12} color="#a78bfa" />
          </div>
          <p style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: '1.5' }}>
            {aiInsights[1]?.message || 'Your sustainability score is improving! Keep up the great work.'}
          </p>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>Quick Actions</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '10px',
        }}>
          {quickActions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
              >
                <Link
                  to={action.path}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '14px 8px',
                    background: 'rgba(30, 41, 59, 0.5)',
                    borderRadius: '14px',
                    textDecoration: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: action.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Icon size={20} color="white" />
                  </div>
                  <span style={{ 
                    fontSize: '11px', 
                    color: '#94a3b8',
                    fontWeight: '500',
                  }}>
                    {action.label}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* More Actions Grid */}
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>Explore</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '10px',
        }}>
          {moreActions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <Link
                  to={action.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px',
                    background: 'rgba(30, 41, 59, 0.4)',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    border: '1px solid rgba(255, 255, 255, 0.03)',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                >
                  <Icon size={18} color={action.color} />
                  <span style={{ 
                    fontSize: '12px', 
                    color: '#e2e8f0',
                    fontWeight: '500',
                  }}>
                    {action.label}
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Active Challenges */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '12px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: '600' }}>Active Challenges</h2>
          <Link to="/app/challenges" style={{ 
            fontSize: '12px', 
            color: '#14b8a6', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            View All <ChevronRight size={14} />
          </Link>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {challenges.slice(0, 2).map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              style={{
                padding: '14px',
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <div>
                  <h3 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '2px' }}>
                    {challenge.title}
                  </h3>
                  <p style={{ fontSize: '11px', color: '#64748b' }}>{challenge.description}</p>
                </div>
                <div style={{
                  padding: '5px 10px',
                  background: 'rgba(245, 158, 11, 0.15)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  height: 'fit-content',
                }}>
                  <Star size={11} color="#f59e0b" />
                  <span style={{ fontSize: '11px', color: '#f59e0b', fontWeight: '600' }}>
                    +{challenge.reward}
                  </span>
                </div>
              </div>
              <div style={{
                height: '5px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '3px',
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${(challenge.progress / challenge.target) * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #14b8a6, #22c55e)',
                  borderRadius: '3px',
                }} />
              </div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginTop: '6px',
                fontSize: '10px',
                color: '#64748b',
              }}>
                <span>{challenge.progress}/{challenge.target}</span>
                <span>{Math.round((challenge.progress / challenge.target) * 100)}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '12px' }}>Recent Activity</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {activities.slice(0, 4).map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px',
                background: 'rgba(30, 41, 59, 0.3)',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.03)',
              }}
            >
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: activity.type === 'waste' ? 'rgba(34, 197, 94, 0.15)' :
                           activity.type === 'water' ? 'rgba(59, 130, 246, 0.15)' :
                           activity.type === 'energy' ? 'rgba(245, 158, 11, 0.15)' :
                           'rgba(139, 92, 246, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
              }}>
                {activity.type === 'waste' ? '♻️' :
                 activity.type === 'water' ? '💧' :
                 activity.type === 'energy' ? '⚡' : '🔄'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ 
                  fontSize: '12px', 
                  fontWeight: '500', 
                  marginBottom: '2px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {activity.action}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '10px', color: '#64748b' }}>{activity.time}</span>
                  <span style={{ 
                    fontSize: '9px', 
                    color: '#14b8a6',
                    background: 'rgba(20, 184, 166, 0.1)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                  }}>
                    AI: {activity.aiConfidence}%
                  </span>
                </div>
              </div>
              <div style={{
                padding: '4px 8px',
                background: activity.status === 'approved' ? 'rgba(34, 197, 94, 0.15)' :
                           activity.status === 'verified' ? 'rgba(59, 130, 246, 0.15)' :
                           'rgba(245, 158, 11, 0.15)',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '600',
                color: activity.status === 'approved' ? '#22c55e' :
                       activity.status === 'verified' ? '#3b82f6' : '#f59e0b',
              }}>
                +{activity.points}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          marginBottom: '12px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: '600' }}>Your Badges</h2>
          <Link to="/app/profile" style={{ 
            fontSize: '12px', 
            color: '#14b8a6', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            View All <ChevronRight size={14} />
          </Link>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          overflowX: 'auto', 
          paddingBottom: '8px',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {currentUser.badges?.map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              style={{
                flexShrink: 0,
                padding: '10px 14px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
                borderRadius: '10px',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Award size={14} color="#f59e0b" />
              <span style={{ fontSize: '11px', color: '#f59e0b', fontWeight: '500' }}>
                {badge}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
