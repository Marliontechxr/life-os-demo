import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../../contexts/AppContext'
import { 
  Brain, Sparkles, Activity, CheckCircle, AlertTriangle,
  TrendingUp, Eye, Cpu, BarChart3, Clock, Zap
} from 'lucide-react'

export default function AIMonitoringPage() {
  const { mockData } = useApp()
  const { validationQueue } = mockData
  const [selectedModel, setSelectedModel] = useState('waste')

  const models = [
    { id: 'waste', name: 'Waste Classification', accuracy: 94.2, requests: 12450, status: 'healthy' },
    { id: 'water', name: 'Leak Detection', accuracy: 89.5, requests: 5230, status: 'healthy' },
    { id: 'energy', name: 'Phantom Load', accuracy: 86.8, requests: 3120, status: 'training' },
    { id: 'food', name: 'Clean Plate CV', accuracy: 91.3, requests: 8900, status: 'healthy' },
  ]

  const recentPredictions = [
    { id: 1, type: 'waste', input: 'Plastic Bottle', prediction: 'Recyclable', confidence: 98, correct: true },
    { id: 2, type: 'water', input: 'Bathroom Pipe', prediction: 'Leak Detected', confidence: 87, correct: true },
    { id: 3, type: 'energy', input: 'Lab Room 3A', prediction: 'Phantom Load', confidence: 72, correct: null },
    { id: 4, type: 'waste', input: 'Tetra Pack', prediction: 'Mixed Material', confidence: 65, correct: false },
    { id: 5, type: 'food', input: 'Plate Scan', prediction: 'Clean Plate', confidence: 94, correct: true },
  ]

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '700' }}>AI/ML Monitoring</h1>
          <Sparkles size={20} color="#a78bfa" />
        </div>
        <p style={{ fontSize: '14px', color: '#94a3b8' }}>
          Monitor model performance, accuracy, and predictions in real-time
        </p>
      </div>

      {/* Overall Stats */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '16px', 
        marginBottom: '24px' 
      }}>
        {[
          { label: 'Total Predictions', value: '45,234', icon: Brain, color: '#8b5cf6' },
          { label: 'Avg Accuracy', value: '91.5%', icon: CheckCircle, color: '#22c55e' },
          { label: 'Avg Response', value: '45ms', icon: Zap, color: '#f59e0b' },
          { label: 'Active Models', value: '4/4', icon: Cpu, color: '#3b82f6' },
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                background: 'rgba(30, 41, 59, 0.5)',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid rgba(255, 255, 255, 0.05)',
              }}
            >
              <Icon size={20} color={stat.color} style={{ marginBottom: '8px' }} />
              <div style={{ fontSize: '22px', fontWeight: '700', marginBottom: '2px' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>{stat.label}</div>
            </motion.div>
          )
        })}
      </div>

      {/* Model Cards */}
      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '16px' }}>Model Performance</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          {models.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              onClick={() => setSelectedModel(model.id)}
              style={{
                background: selectedModel === model.id 
                  ? 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.1))'
                  : 'rgba(30, 41, 59, 0.5)',
                borderRadius: '14px',
                padding: '16px',
                border: selectedModel === model.id 
                  ? '2px solid rgba(139, 92, 246, 0.5)'
                  : '1px solid rgba(255, 255, 255, 0.05)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: '600' }}>{model.name}</h3>
                <span style={{
                  padding: '3px 8px',
                  background: model.status === 'healthy' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                  borderRadius: '10px',
                  fontSize: '10px',
                  fontWeight: '600',
                  color: model.status === 'healthy' ? '#22c55e' : '#f59e0b',
                }}>
                  {model.status}
                </span>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', color: '#64748b' }}>Accuracy</span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: model.accuracy > 90 ? '#22c55e' : '#f59e0b' }}>
                  {model.accuracy}%
                </span>
              </div>
              
              <div style={{
                height: '4px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '2px',
                overflow: 'hidden',
                marginBottom: '10px',
              }}>
                <div style={{
                  width: `${model.accuracy}%`,
                  height: '100%',
                  background: model.accuracy > 90 
                    ? 'linear-gradient(90deg, #22c55e, #14b8a6)'
                    : 'linear-gradient(90deg, #f59e0b, #ef4444)',
                  borderRadius: '2px',
                }} />
              </div>
              
              <div style={{ fontSize: '11px', color: '#64748b' }}>
                {model.requests.toLocaleString()} predictions today
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Predictions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        style={{
          background: 'rgba(30, 41, 59, 0.5)',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600' }}>Recent Predictions</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Activity size={14} color="#22c55e" />
            <span style={{ fontSize: '12px', color: '#22c55e' }}>Live</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {recentPredictions.map((pred, index) => (
            <div
              key={pred.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.02)',
                borderRadius: '10px',
              }}
            >
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: pred.type === 'waste' ? 'rgba(34, 197, 94, 0.15)' :
                           pred.type === 'water' ? 'rgba(59, 130, 246, 0.15)' :
                           pred.type === 'energy' ? 'rgba(245, 158, 11, 0.15)' :
                           'rgba(139, 92, 246, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
              }}>
                {pred.type === 'waste' ? '♻️' :
                 pred.type === 'water' ? '💧' :
                 pred.type === 'energy' ? '⚡' : '🍽️'}
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '13px', fontWeight: '500', marginBottom: '2px' }}>
                  {pred.input} → {pred.prediction}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>
                  Confidence: {pred.confidence}%
                </div>
              </div>

              <div style={{
                padding: '4px 10px',
                background: pred.correct === true ? 'rgba(34, 197, 94, 0.15)' :
                           pred.correct === false ? 'rgba(239, 68, 68, 0.15)' :
                           'rgba(245, 158, 11, 0.15)',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '600',
                color: pred.correct === true ? '#22c55e' :
                       pred.correct === false ? '#ef4444' : '#f59e0b',
              }}>
                {pred.correct === true ? 'Correct' :
                 pred.correct === false ? 'Incorrect' : 'Pending'}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
