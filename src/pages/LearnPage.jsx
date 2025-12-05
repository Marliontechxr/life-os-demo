import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '../contexts/AppContext'
import { 
  BookOpen, PlayCircle, CheckCircle, Clock, Star, Brain,
  Sparkles, ChevronRight, Lock, Award, Zap
} from 'lucide-react'

export default function LearnPage() {
  const { mockData } = useApp()
  const { courses } = mockData
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'All Courses' },
    { id: 'waste', label: 'Waste' },
    { id: 'water', label: 'Water' },
    { id: 'energy', label: 'Energy' },
    { id: 'advanced', label: 'Advanced' },
  ]

  const filteredCourses = activeCategory === 'all' 
    ? courses 
    : courses.filter(c => c.category === activeCategory)

  return (
    <div style={{ padding: '16px', paddingTop: '8px' }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: '20px' }}
      >
        <h1 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '4px' }}>
          Learn & Grow 📚
        </h1>
        <p style={{ fontSize: '13px', color: '#94a3b8' }}>
          AI-powered courses to boost your sustainability skills
        </p>
      </motion.div>

      {/* AI Learning Assistant */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.1))',
          borderRadius: '16px',
          padding: '16px',
          marginBottom: '20px',
          border: '1px solid rgba(139, 92, 246, 0.2)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Brain size={24} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>AI Learning Coach</span>
              <Sparkles size={14} color="#a78bfa" />
            </div>
            <p style={{ fontSize: '12px', color: '#c4b5fd' }}>
              Based on your profile, I recommend starting with "Energy Efficiency"
            </p>
          </div>
        </div>
        <button style={{
          width: '100%',
          marginTop: '12px',
          padding: '10px',
          background: 'rgba(139, 92, 246, 0.3)',
          border: '1px solid rgba(139, 92, 246, 0.4)',
          borderRadius: '10px',
          color: '#e9d5ff',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
        }}>
          <Zap size={16} />
          Start AI-Recommended Path
        </button>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '16px',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              flexShrink: 0,
              padding: '8px 16px',
              background: activeCategory === cat.id 
                ? 'linear-gradient(135deg, #14b8a6, #0d9488)' 
                : 'rgba(30, 41, 59, 0.5)',
              border: activeCategory === cat.id 
                ? 'none' 
                : '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '20px',
              color: activeCategory === cat.id ? 'white' : '#94a3b8',
              fontSize: '13px',
              fontWeight: '500',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* Course List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredCourses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            style={{
              background: 'rgba(30, 41, 59, 0.5)',
              borderRadius: '16px',
              padding: '16px',
              border: '1px solid rgba(255, 255, 255, 0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: course.progress === 100 
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : course.progress > 0
                    ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                    : 'rgba(100, 116, 139, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                {course.progress === 100 ? (
                  <CheckCircle size={24} color="white" />
                ) : course.progress > 0 ? (
                  <PlayCircle size={24} color="white" />
                ) : (
                  <BookOpen size={24} color="#94a3b8" />
                )}
              </div>
              
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>
                    {course.title}
                  </h3>
                  {course.aiPowered && (
                    <span style={{
                      padding: '2px 6px',
                      background: 'rgba(139, 92, 246, 0.2)',
                      borderRadius: '4px',
                      fontSize: '9px',
                      color: '#a78bfa',
                      fontWeight: '600',
                    }}>
                      AI
                    </span>
                  )}
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={12} /> {course.duration}
                  </span>
                  <span style={{ fontSize: '11px', color: '#64748b', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <BookOpen size={12} /> {course.lessons} lessons
                  </span>
                </div>

                {/* Progress Bar */}
                <div style={{
                  height: '4px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '2px',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${course.progress}%`,
                    height: '100%',
                    background: course.progress === 100 
                      ? '#22c55e' 
                      : 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                    borderRadius: '2px',
                  }} />
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  marginTop: '6px',
                }}>
                  <span style={{ fontSize: '10px', color: '#64748b' }}>
                    {course.progress}% complete
                  </span>
                  <span style={{ 
                    fontSize: '10px', 
                    color: course.progress === 100 ? '#22c55e' : '#3b82f6',
                    fontWeight: '600',
                  }}>
                    {course.progress === 100 ? 'Completed ✓' : course.progress > 0 ? 'Continue' : 'Start'}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
