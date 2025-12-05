import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => useContext(AppContext)

// Mock data for the prototype
const mockUsers = {
  student: {
    id: 1,
    name: 'Priya Sharma',
    role: 'student',
    avatar: '👩‍🎓',
    campus: 'IIT Delhi',
    department: 'Computer Science',
    lifePoints: 2450,
    level: 12,
    streak: 7,
    rank: 23,
    trustScore: 78,
    badges: ['Eco Warrior', 'Leak Hunter', 'Clean Plate Champion'],
    certifications: [
      { id: 1, name: 'Waste Segregation Fundamentals', issuer: 'LiFE-OS Academy', date: '2025-10-15', verified: true },
      { id: 2, name: 'Water Conservation Basics', issuer: 'LiFE-OS Academy', date: '2025-11-02', verified: true },
    ],
    stats: {
      wasteRecycled: 45.2,
      waterSaved: 1250,
      energySaved: 89,
      itemsTraded: 12,
      co2Saved: 23.5
    }
  },
  ambassador: {
    id: 2,
    name: 'Rahul Verma',
    role: 'ambassador',
    avatar: '🌟',
    campus: 'IIT Delhi',
    department: 'Environmental Engineering',
    lifePoints: 8750,
    level: 28,
    streak: 45,
    rank: 3,
    trustScore: 95,
    verified: true,
    mentees: 24,
    badges: ['Verified Ambassador', 'Top Reviewer', 'Mentor Elite', 'AI Validator'],
    certifications: [
      { id: 1, name: 'Advanced Sustainability Leadership', issuer: 'LiFE-OS Academy', date: '2025-09-20', verified: true },
      { id: 2, name: 'Peer Review Excellence', issuer: 'LiFE-OS Academy', date: '2025-10-10', verified: true },
      { id: 3, name: 'Campus Ambassador Certification', issuer: 'Mission LiFE', date: '2025-11-05', verified: true },
    ],
    stats: {
      wasteRecycled: 234.5,
      waterSaved: 8900,
      energySaved: 456,
      itemsTraded: 67,
      reviewsCompleted: 342,
      co2Saved: 156.8
    }
  },
  coordinator: {
    id: 3,
    name: 'Dr. Anita Desai',
    role: 'coordinator',
    avatar: '👩‍💼',
    campus: 'IIT Delhi',
    department: 'Campus Sustainability Office',
    campusRank: 4,
    nationalRank: 12,
    totalStudents: 8542,
    activeUsers: 5231,
    pendingValidations: 45,
    stats: {
      totalWaste: 12450,
      totalWater: 456000,
      totalEnergy: 8900,
      vigilanceScore: 87,
      aiAccuracy: 94.2
    }
  },
  admin: {
    id: 4,
    name: 'Mission LiFE Admin',
    role: 'admin',
    avatar: '🏛️',
    organization: 'National Program Office',
    totalCampuses: 156,
    totalUsers: 125000,
    activeToday: 34521,
    pendingAudits: 12,
    stats: {
      totalWaste: 45200,
      totalWater: 2100000,
      totalEnergy: 89500,
      aiValidations: 45000,
      mlPredictionAccuracy: 91.5
    }
  }
}

const mockNotifications = [
  { id: 1, type: 'ai', title: 'AI Insight', message: 'Your waste patterns show 15% improvement this week!', time: '2m ago', read: false },
  { id: 2, type: 'achievement', title: 'New Badge Earned!', message: 'You earned "7-Day Streak" badge', time: '10m ago', read: false },
  { id: 3, type: 'challenge', title: 'Daily Challenge', message: 'Scan 3 items today for bonus points', time: '1h ago', read: false },
  { id: 4, type: 'review', title: 'Review Request', message: 'Help verify a peer upload', time: '3h ago', read: true },
  { id: 5, type: 'leaderboard', title: 'Rank Up!', message: 'You moved from #25 to #23', time: '5h ago', read: true },
]

const mockLeaderboard = [
  { rank: 1, name: 'IIT Bombay', score: 94.5, change: 0, students: 12450, vigilance: 92, efficiency: 96 },
  { rank: 2, name: 'IIT Madras', score: 92.3, change: 1, students: 11200, vigilance: 89, efficiency: 94 },
  { rank: 3, name: 'IIT Kanpur', score: 91.8, change: -1, students: 9800, vigilance: 88, efficiency: 93 },
  { rank: 4, name: 'IIT Delhi', score: 89.2, change: 2, students: 8542, vigilance: 87, efficiency: 91 },
  { rank: 5, name: 'NIT Trichy', score: 87.6, change: 0, students: 7200, vigilance: 85, efficiency: 89 },
  { rank: 6, name: 'BITS Pilani', score: 86.4, change: 3, students: 6800, vigilance: 84, efficiency: 88 },
  { rank: 7, name: 'IIT Roorkee', score: 85.9, change: -2, students: 8100, vigilance: 83, efficiency: 87 },
  { rank: 8, name: 'NIT Warangal', score: 84.2, change: 1, students: 5400, vigilance: 82, efficiency: 86 },
]

const mockActivities = [
  { id: 1, type: 'waste', action: 'Recycled plastic bottle', points: 15, time: '10m ago', status: 'approved', aiConfidence: 96 },
  { id: 2, type: 'water', action: 'Reported leaking tap in Block A', points: 25, time: '2h ago', status: 'verified', aiConfidence: 88 },
  { id: 3, type: 'energy', action: 'Reported phantom load in Lab 3', points: 30, time: '5h ago', status: 'pending', aiConfidence: 72 },
  { id: 4, type: 'circular', action: 'Listed textbook for trade', points: 10, time: '1d ago', status: 'approved', aiConfidence: 100 },
  { id: 5, type: 'waste', action: 'Clean plate verified', points: 20, time: '1d ago', status: 'approved', aiConfidence: 94 },
]

const mockValidationQueue = [
  { id: 1, user: 'Amit K.', type: 'waste', item: 'Tetra pack disposal', confidence: 72, image: '📦', campus: 'IIT Delhi', aiReason: 'Uncertain material composition detected' },
  { id: 2, user: 'Sneha R.', type: 'water', item: 'Leak report', confidence: 65, image: '💧', campus: 'IIT Delhi', aiReason: 'Location validation pending' },
  { id: 3, user: 'Vikram S.', type: 'energy', item: 'Empty room with AC', confidence: 58, image: '⚡', campus: 'NIT Trichy', aiReason: 'Motion detected in frame' },
  { id: 4, user: 'Priyanka M.', type: 'waste', item: 'E-waste disposal', confidence: 81, image: '🔌', campus: 'BITS Pilani', aiReason: 'High confidence - auto-approve candidate' },
]

const mockMarketplace = [
  { id: 1, title: 'Engineering Mathematics - Kreyszig', seller: 'Rahul V.', price: 350, lifePrice: 500, condition: 'Good', image: '📚', co2Saved: 2.5 },
  { id: 2, title: 'Lab Coat (Size M)', seller: 'Priya S.', price: 200, lifePrice: 300, condition: 'Like New', image: '🥼', co2Saved: 1.8 },
  { id: 3, title: 'Scientific Calculator', seller: 'Amit K.', price: 450, lifePrice: 650, condition: 'Good', image: '🔢', co2Saved: 0.5 },
  { id: 4, title: 'Drafter Set Complete', seller: 'Sneha R.', price: 180, lifePrice: 250, condition: 'Used', image: '📐', co2Saved: 0.8 },
]

const mockRewards = [
  { id: 1, title: 'Free Coffee', brand: 'Campus Cafe', points: 100, image: '☕', category: 'food' },
  { id: 2, title: '20% Off', brand: 'Mamaearth', points: 250, image: '🧴', category: 'personal' },
  { id: 3, title: 'Free Earbuds', brand: 'boAt', points: 5000, image: '🎧', category: 'tech' },
  { id: 4, title: 'Canteen Coupon ₹50', brand: 'Campus Mess', points: 150, image: '🍽️', category: 'food' },
  { id: 5, title: 'Internship Fast-Track', brand: 'TCS', points: 10000, image: '💼', category: 'career' },
]

const mockChallenges = [
  { id: 1, title: 'Clean Plate Week', description: 'Zero food waste for 7 days', progress: 5, target: 7, reward: 500, type: 'streak' },
  { id: 2, title: 'Leak Detective', description: 'Report 5 water leaks', progress: 3, target: 5, reward: 300, type: 'action' },
  { id: 3, title: 'Power Patrol', description: 'Find 10 phantom loads', progress: 7, target: 10, reward: 400, type: 'action' },
  { id: 4, title: 'Circular Champion', description: 'Trade 3 items', progress: 1, target: 3, reward: 250, type: 'trade' },
]

const mockCourses = [
  { id: 1, title: 'Waste Segregation 101', duration: '30 min', lessons: 5, progress: 100, category: 'waste', aiPowered: true },
  { id: 2, title: 'Water Conservation Basics', duration: '25 min', lessons: 4, progress: 75, category: 'water', aiPowered: true },
  { id: 3, title: 'Energy Efficiency at Campus', duration: '40 min', lessons: 6, progress: 50, category: 'energy', aiPowered: false },
  { id: 4, title: 'Circular Economy Principles', duration: '35 min', lessons: 5, progress: 0, category: 'circular', aiPowered: true },
  { id: 5, title: 'Peer Review Excellence', duration: '20 min', lessons: 3, progress: 0, category: 'skills', aiPowered: false },
  { id: 6, title: 'AI-Powered Sustainability', duration: '45 min', lessons: 7, progress: 25, category: 'advanced', aiPowered: true },
]

const mockAIInsights = [
  { id: 1, type: 'prediction', title: 'Waste Surge Alert', message: 'Expected 40% increase in plastic waste next week due to campus fest', severity: 'warning' },
  { id: 2, type: 'pattern', title: 'Behavioral Pattern', message: 'Your water conservation actions peak on Mondays. Try maintaining consistency!', severity: 'info' },
  { id: 3, type: 'anomaly', title: 'Anomaly Detected', message: 'Unusual energy consumption pattern in Hostel Block C detected', severity: 'alert' },
  { id: 4, type: 'recommendation', title: 'Personalized Tip', message: 'Based on your profile, focus on energy actions to reach Level 13 faster', severity: 'success' },
]

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  const [theme, setTheme] = useState('dark')

  const login = (role) => {
    setCurrentUser(mockUsers[role])
    setIsLoggedIn(true)
  }

  const logout = () => {
    setCurrentUser(null)
    setIsLoggedIn(false)
  }

  const switchRole = (role) => {
    setCurrentUser(mockUsers[role])
  }

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const value = {
    currentUser,
    isLoggedIn,
    login,
    logout,
    switchRole,
    notifications,
    markNotificationRead,
    theme,
    setTheme,
    mockData: {
      leaderboard: mockLeaderboard,
      activities: mockActivities,
      validationQueue: mockValidationQueue,
      marketplace: mockMarketplace,
      rewards: mockRewards,
      challenges: mockChallenges,
      courses: mockCourses,
      aiInsights: mockAIInsights,
      users: mockUsers
    }
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
