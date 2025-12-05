import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, X, Check, AlertCircle, Sparkles, 
  MapPin, Recycle, Trash2, Leaf, Info,
  RotateCcw, Zap, ChevronUp
} from 'lucide-react'

const wasteTypes = [
  { id: 'plastic', label: 'Plastic', color: '#3b82f6', icon: '🔵', bin: 'Blue Bin' },
  { id: 'paper', label: 'Paper', color: '#22c55e', icon: '📄', bin: 'Green Bin' },
  { id: 'organic', label: 'Organic', color: '#84cc16', icon: '🌱', bin: 'Green Bin' },
  { id: 'metal', label: 'Metal', color: '#94a3b8', icon: '🔩', bin: 'Blue Bin' },
  { id: 'glass', label: 'Glass', color: '#06b6d4', icon: '🫙', bin: 'Blue Bin' },
  { id: 'ewaste', label: 'E-Waste', color: '#f59e0b', icon: '🔌', bin: 'E-Waste Box' },
]

const mockDetection = {
  item: 'Plastic Bottle (PET)',
  type: 'plastic',
  confidence: 94,
  bin: 'Blue Bin',
  points: 15,
  carbonSaved: '0.3kg CO2',
  tips: 'Remove the cap and label before recycling for better processing.',
}

export default function ScanPage() {
  const [scanState, setScanState] = useState('ready') // ready, scanning, detected, confirmed
  const [showGuide, setShowGuide] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    // Simulate camera access (in real app, use navigator.mediaDevices.getUserMedia)
    return () => {
      // Cleanup camera
    }
  }, [])

  const startScan = () => {
    setScanState('scanning')
    // Simulate AI detection
    setTimeout(() => {
      setScanState('detected')
    }, 2000)
  }

  const confirmScan = () => {
    setScanState('confirmed')
    setTimeout(() => {
      setScanState('ready')
    }, 3000)
  }

  const resetScan = () => {
    setScanState('ready')
  }

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 180px)',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Camera View */}
      <div style={{
        flex: 1,
        position: 'relative',
        background: '#000',
        borderRadius: '0 0 32px 32px',
        overflow: 'hidden',
        minHeight: '400px',
      }}>
        {/* Simulated Camera Feed */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {scanState === 'ready' && (
            <div style={{ textAlign: 'center' }}>
              <Camera size={48} color="#64748b" style={{ marginBottom: '16px' }} />
              <p style={{ color: '#64748b', fontSize: '14px' }}>Camera preview</p>
            </div>
          )}
        </div>

        {/* Scan Frame Overlay */}
        <div style={{
          position: 'absolute',
          inset: '20%',
          border: '2px dashed rgba(20, 184, 166, 0.5)',
          borderRadius: '24px',
          pointerEvents: 'none',
        }}>
          {scanState === 'scanning' && (
            <motion.div
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, transparent, #14b8a6, transparent)',
              }}
            />
          )}
        </div>

        {/* Location Badge */}
        <div style={{
          position: 'absolute',
          top: '16px',
          left: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
        }}>
          <MapPin size={14} color="#22c55e" />
          <span style={{ fontSize: '12px', color: '#22c55e' }}>Near Blue Bin #4</span>
        </div>

        {/* AI Assistant Badge */}
        <div style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          background: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(10px)',
          borderRadius: '20px',
        }}>
          <Sparkles size={14} color="#f59e0b" />
          <span style={{ fontSize: '12px', color: '#f59e0b' }}>AI Ready</span>
        </div>

        {/* Detection Result Overlay */}
        <AnimatePresence>
          {scanState === 'detected' && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.9))',
                padding: '60px 20px 20px',
              }}
            >
              <div style={{
                background: 'rgba(30, 41, 59, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(20, 184, 166, 0.3)',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
                  <div style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'rgba(59, 130, 246, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                  }}>
                    🧴
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600' }}>{mockDetection.item}</h3>
                      <span style={{
                        padding: '2px 8px',
                        background: 'rgba(34, 197, 94, 0.2)',
                        borderRadius: '6px',
                        fontSize: '11px',
                        color: '#22c55e',
                        fontWeight: '600',
                      }}>
                        {mockDetection.confidence}% match
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#94a3b8' }}>
                      Put in <span style={{ color: '#3b82f6', fontWeight: '600' }}>{mockDetection.bin}</span>
                    </p>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderRadius: '12px',
                  marginBottom: '16px',
                }}>
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: '#14b8a6' }}>
                      +{mockDetection.points}
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Points</div>
                  </div>
                  <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.1)' }} />
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: '#22c55e' }}>
                      {mockDetection.carbonSaved}
                    </div>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>Saved</div>
                  </div>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  padding: '12px',
                  background: 'rgba(245, 158, 11, 0.1)',
                  borderRadius: '10px',
                  marginBottom: '16px',
                }}>
                  <Info size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <p style={{ fontSize: '12px', color: '#f59e0b', lineHeight: '1.5' }}>
                    {mockDetection.tips}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <button
                    onClick={resetScan}
                    style={{
                      flex: 1,
                      padding: '14px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px',
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    <RotateCcw size={18} />
                    Rescan
                  </button>
                  <button
                    onClick={confirmScan}
                    style={{
                      flex: 2,
                      padding: '14px',
                      background: 'linear-gradient(135deg, #0d9488, #0f766e)',
                      border: 'none',
                      borderRadius: '12px',
                      color: 'white',
                      fontSize: '14px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: 'pointer',
                    }}
                  >
                    <Check size={18} />
                    Confirm & Earn
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confirmed Animation */}
        <AnimatePresence>
          {scanState === 'confirmed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(0, 0, 0, 0.8)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #22c55e, #16a34a)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '24px',
                  boxShadow: '0 0 60px rgba(34, 197, 94, 0.5)',
                }}
              >
                <Check size={48} color="white" />
              </motion.div>
              <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                Great Job! 🎉
              </h2>
              <p style={{ fontSize: '16px', color: '#94a3b8', marginBottom: '16px' }}>
                +{mockDetection.points} LiFE Points Earned
              </p>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 20px',
                background: 'rgba(34, 197, 94, 0.2)',
                borderRadius: '20px',
              }}>
                <Zap size={16} color="#22c55e" />
                <span style={{ color: '#22c55e', fontWeight: '500' }}>Streak: 8 days 🔥</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Controls */}
      <div style={{ padding: '20px' }}>
        {scanState === 'ready' && (
          <>
            {/* Scan Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={startScan}
              style={{
                width: '100%',
                padding: '16px',
                background: 'linear-gradient(135deg, #0d9488, #0f766e)',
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
                marginBottom: '16px',
              }}
            >
              <Camera size={20} />
              Start Scanning
            </motion.button>

            {/* Waste Type Guide Toggle */}
            <button
              onClick={() => setShowGuide(!showGuide)}
              style={{
                width: '100%',
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '12px',
                color: '#94a3b8',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer',
              }}
            >
              <Recycle size={16} />
              Waste Sorting Guide
              <ChevronUp 
                size={16} 
                style={{ 
                  transform: showGuide ? 'rotate(180deg)' : 'rotate(0)',
                  transition: 'transform 0.2s',
                }} 
              />
            </button>

            {/* Waste Type Guide */}
            <AnimatePresence>
              {showGuide && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '8px',
                    marginTop: '16px',
                  }}>
                    {wasteTypes.map((type) => (
                      <div
                        key={type.id}
                        style={{
                          padding: '12px',
                          background: `${type.color}15`,
                          borderRadius: '12px',
                          border: `1px solid ${type.color}30`,
                          textAlign: 'center',
                        }}
                      >
                        <div style={{ fontSize: '24px', marginBottom: '4px' }}>{type.icon}</div>
                        <div style={{ fontSize: '11px', fontWeight: '600', color: type.color }}>
                          {type.label}
                        </div>
                        <div style={{ fontSize: '10px', color: '#64748b' }}>{type.bin}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        {scanState === 'scanning' && (
          <div style={{ textAlign: 'center' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                border: '3px solid rgba(20, 184, 166, 0.2)',
                borderTopColor: '#14b8a6',
                margin: '0 auto 16px',
              }}
            />
            <p style={{ fontSize: '14px', color: '#94a3b8' }}>
              <Sparkles size={14} style={{ display: 'inline', marginRight: '6px' }} />
              AI analyzing your item...
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
