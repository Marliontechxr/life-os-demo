import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  Brain, Sparkles, TrendingUp, AlertTriangle, Lightbulb,
  BarChart3, Target, Zap, Calendar, ChevronRight,
  Droplets, Leaf, Activity
} from 'lucide-react'

export default function AIInsightsPage() {
  const { currentUser, mockData } = useApp()
  const { aiInsights } = mockData
  const [activeTab, setActiveTab] = useState('insights')

  if (!currentUser) return null

  const tabs = [
    { id: 'insights', label: 'Insights' },
    { id: 'predictions', label: 'Predictions' },
    { id: 'recommendations', label: 'For You' },
  ]

  const getInsightIcon = (type) => {
    switch (type) {
      case 'prediction': return TrendingUp
      case 'pattern': return Activity
      case 'anomaly': return AlertTriangle
      case 'recommendation': return Lightbulb
      default: return Brain
    }
  }

  const getInsightColor = (severity) => {
    switch (severity) {
      case 'warning': return '#f59e0b'
      case 'alert': return '#ef4444'
      case 'success': return '#22c55e'
      default: return '#3b82f6'
    }
  }

  return (
    <div style={{ padding: '16px', paddingTop: '8px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '20px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '700' }}>AI Insights</h1>
          <Sparkles size={20} color="#a78bfa" />
        </div>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          Personalized intelligence powered by machine learning
        </p>
      </motion.div>

      {/* AI Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.15))',
          borderRadius: '20px',
          padding: '20px',
          marginBottom: '20px',
          border: '1px solid rgba(139, 92, 246, 0.3)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{
          position: 'absolute',
          top: '-30%',
          right: '-10%',
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          borderRadius: '50%',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Brain size={26} color="white" />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>Your AI Summary</div>
              <div style={{ fontSize: '11px', color: '#c4b5fd' }}>Updated 5 minutes ago</div>
            </div>
          </div>

          <p style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: '1.6', marginBottom: '16px' }}>
            Your sustainability score is <span style={{ color: '#22c55e', fontWeight: '600' }}>15% higher</span> than 
            last week. Focus on <span style={{ color: '#f59e0b', fontWeight: '600' }}>energy conservation</span> to 
            reach Level {currentUser.level + 1} faster.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <div style={{ textAlign: 'center', padding: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
              <Leaf size={18} color="#22c55e" style={{ marginBottom: '4px' }} />
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#22c55e' }}>+12%</div>
              <div style={{ fontSize: '10px', color: '#94a3b8' }}>Waste</div>
            </div>
            <div style={{ textAlign: 'center', padding: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
              <Droplets size={18} color="#3b82f6" style={{ marginBottom: '4px' }} />
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#3b82f6' }}>+8%</div>
              <div style={{ fontSize: '10px', color: '#94a3b8' }}>Water</div>
            </div>
            <div style={{ textAlign: 'center', padding: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
              <Zap size={18} color="#f59e0b" style={{ marginBottom: '4px' }} />
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#f59e0b' }}>-3%</div>
              <div style={{ fontSize: '10px', color: '#94a3b8' }}>Energy</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '16px',
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '10px',
              background: activeTab === tab.id 
                ? 'linear-gradient(135deg, #14b8a6, #0d9488)' 
                : 'rgba(30, 41, 59, 0.5)',
              border: activeTab === tab.id 
                ? 'none' 
                : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              color: activeTab === tab.id ? 'white' : '#94a3b8',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Insights List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {aiInsights.map((insight, index) => {
          const Icon = getInsightIcon(insight.type)
          const color = getInsightColor(insight.severity)
          
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '16px',
                padding: '16px',
                border: `1px solid ${color}30`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: `${color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={20} color={color} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontSize: '10px', color: color, fontWeight: '600', textTransform: 'uppercase' }}>
                      {insight.type}
                    </span>
                    <Sparkles size={10} color="#a78bfa" />
                  </div>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'white', marginBottom: '6px' }}>
                    {insight.title}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#94a3b8', lineHeight: '1.5' }}>
                    {insight.message}
                  </p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* ML Prediction Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        style={{
          marginTop: '20px',
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '16px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <BarChart3 size={18} color="#14b8a6" />
          <span style={{ fontSize: '14px', fontWeight: '600' }}>7-Day Forecast</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{
                width: '24px',
                height: `${30 + Math.random() * 40}px`,
                background: i < 5 
                  ? 'linear-gradient(180deg, #14b8a6, #0d9488)'
                  : 'rgba(100, 116, 139, 0.3)',
                borderRadius: '4px',
                marginBottom: '6px',
              }} />
              <span style={{ fontSize: '10px', color: i < 5 ? '#14b8a6' : '#64748b' }}>{day}</span>
            </div>
          ))}
        </div>
        
        <p style={{ fontSize: '11px', color: '#64748b', textAlign: 'center' }}>
          ML predicts <span style={{ color: '#22c55e' }}>+18%</span> activity increase this week
        </p>
      </motion.div>
    </div>
  )
}
