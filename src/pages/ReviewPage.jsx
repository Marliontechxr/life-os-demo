import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  CheckCircle, XCircle, AlertCircle, ChevronLeft, ChevronRight,
  MapPin, Clock, User, Sparkles, ThumbsUp, ThumbsDown, SkipForward
} from 'lucide-react'

export default function ReviewPage() {
  const { mockData, currentUser } = useApp()
  const { validationQueue } = mockData
  const [currentIndex, setCurrentIndex] = useState(0)
  const [decision, setDecision] = useState(null)

  const currentItem = validationQueue[currentIndex]

  const handleDecision = (action) => {
    setDecision(action)
    setTimeout(() => {
      setDecision(null)
      if (currentIndex < validationQueue.length - 1) {
        setCurrentIndex(prev => prev + 1)
      }
    }, 500)
  }

  return (
    <div style={{ 
      padding: '20px', 
      minHeight: 'calc(100vh - 180px)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '20px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Sparkles size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700' }}>Peer Review</h1>
            <p style={{ fontSize: '12px', color: '#64748b' }}>
              Help validate uploads, earn points
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        <div style={{
          flex: 1,
          padding: '14px',
          background: 'rgba(34, 197, 94, 0.15)',
          borderRadius: '12px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#22c55e' }}>
            {currentUser.stats?.reviewsCompleted || 45}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>Reviews Done</div>
        </div>
        <div style={{
          flex: 1,
          padding: '14px',
          background: 'rgba(245, 158, 11, 0.15)',
          borderRadius: '12px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#f59e0b' }}>
            {validationQueue.length}
          </div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>In Queue</div>
        </div>
        <div style={{
          flex: 1,
          padding: '14px',
          background: 'rgba(139, 92, 246, 0.15)',
          borderRadius: '12px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '20px', fontWeight: '700', color: '#8b5cf6' }}>
            +5
          </div>
          <div style={{ fontSize: '11px', color: '#64748b' }}>Per Review</div>
        </div>
      </motion.div>

      {/* Review Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            style={{
              flex: 1,
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Image Area */}
            <div style={{
              height: '200px',
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '80px',
              position: 'relative',
            }}>
              {currentItem?.image}
              
              {/* Confidence Badge */}
              <div style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                padding: '8px 14px',
                background: currentItem?.confidence > 80 ? 'rgba(34, 197, 94, 0.9)' :
                           currentItem?.confidence > 60 ? 'rgba(245, 158, 11, 0.9)' :
                           'rgba(239, 68, 68, 0.9)',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}>
                <Sparkles size={14} color="white" />
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'white' }}>
                  AI: {currentItem?.confidence}%
                </span>
              </div>

              {/* Progress */}
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                right: '16px',
                display: 'flex',
                gap: '4px',
              }}>
                {validationQueue.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: '4px',
                      borderRadius: '2px',
                      background: i < currentIndex ? '#22c55e' :
                                 i === currentIndex ? '#8b5cf6' :
                                 'rgba(255, 255, 255, 0.2)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '20px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'rgba(139, 92, 246, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <User size={16} color="#8b5cf6" />
                </div>
                <span style={{ fontSize: '14px', fontWeight: '500' }}>{currentItem?.user}</span>
                <span style={{ fontSize: '12px', color: '#64748b' }}>• {currentItem?.campus}</span>
              </div>

              <h2 style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>
                {currentItem?.item}
              </h2>

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                background: currentItem?.type === 'waste' ? 'rgba(34, 197, 94, 0.15)' :
                           currentItem?.type === 'water' ? 'rgba(59, 130, 246, 0.15)' :
                           'rgba(245, 158, 11, 0.15)',
                borderRadius: '8px',
              }}>
                <span style={{ fontSize: '14px' }}>
                  {currentItem?.type === 'waste' ? '♻️' :
                   currentItem?.type === 'water' ? '💧' : '⚡'}
                </span>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: '500',
                  color: currentItem?.type === 'waste' ? '#22c55e' :
                         currentItem?.type === 'water' ? '#3b82f6' : '#f59e0b',
                  textTransform: 'capitalize',
                }}>
                  {currentItem?.type}
                </span>
              </div>

              <div style={{
                marginTop: '20px',
                padding: '16px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '12px',
              }}>
                <p style={{ fontSize: '13px', color: '#94a3b8', textAlign: 'center' }}>
                  Does this look like a valid <strong style={{ color: 'white' }}>{currentItem?.item}</strong>?
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Decision Animation Overlay */}
        <AnimatePresence>
          {decision && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0, 0, 0, 0.5)',
                borderRadius: '24px',
              }}
            >
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                background: decision === 'approve' ? '#22c55e' : 
                           decision === 'reject' ? '#ef4444' : '#64748b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {decision === 'approve' ? <ThumbsUp size={40} color="white" /> :
                 decision === 'reject' ? <ThumbsDown size={40} color="white" /> :
                 <SkipForward size={40} color="white" />}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          display: 'flex',
          gap: '12px',
          marginTop: '20px',
        }}
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleDecision('reject')}
          style={{
            flex: 1,
            padding: '16px',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            color: '#ef4444',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          <XCircle size={20} />
          Reject
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleDecision('skip')}
          style={{
            padding: '16px 20px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#64748b',
          }}
        >
          <SkipForward size={20} />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleDecision('approve')}
          style={{
            flex: 1,
            padding: '16px',
            background: 'linear-gradient(135deg, #22c55e, #16a34a)',
            border: 'none',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            color: 'white',
            fontSize: '14px',
            fontWeight: '600',
          }}
        >
          <CheckCircle size={20} />
          Approve
        </motion.button>
      </motion.div>
    </div>
  )
}
