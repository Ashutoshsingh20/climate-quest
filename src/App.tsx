import { useState, useEffect } from 'react'
import './App.css'

interface Challenge {
  id: number
  title: string
  description: string
  impact: string
  points: number
  category: 'transport' | 'food' | 'energy' | 'waste'
  completed: boolean
}

const CHALLENGES: Challenge[] = [
  {
    id: 1,
    title: "Walk or Bike Today",
    description: "Choose walking or biking instead of driving for trips under 2 miles",
    impact: "Saves ~2.3 kg CO₂",
    points: 50,
    category: 'transport',
    completed: false
  },
  {
    id: 2,
    title: "Meatless Monday",
    description: "Go plant-based for all meals today",
    impact: "Saves ~3.4 kg CO₂",
    points: 75,
    category: 'food',
    completed: false
  },
  {
    id: 3,
    title: "Unplug Devices",
    description: "Unplug devices and chargers when not in use",
    impact: "Saves ~0.5 kg CO₂",
    points: 25,
    category: 'energy',
    completed: false
  },
  {
    id: 4,
    title: "Zero Waste Shopping",
    description: "Bring reusable bags and containers when shopping",
    impact: "Prevents plastic waste",
    points: 40,
    category: 'waste',
    completed: false
  },
  {
    id: 5,
    title: "Cold Water Laundry",
    description: "Wash your clothes in cold water instead of hot",
    impact: "Saves ~1.2 kg CO₂",
    points: 35,
    category: 'energy',
    completed: false
  },
  {
    id: 6,
    title: "Compost Organic Waste",
    description: "Start composting your food scraps today",
    impact: "Reduces methane emissions",
    points: 60,
    category: 'waste',
    completed: false
  }
]

function App() {
  const [challenges, setChallenges] = useState<Challenge[]>(() => {
    const saved = localStorage.getItem('climateQuestChallenges')
    return saved ? JSON.parse(saved) : CHALLENGES
  })
  
  const [totalPoints, setTotalPoints] = useState(() => {
    const saved = localStorage.getItem('climateQuestPoints')
    return saved ? Number.parseInt(saved, 10) : 0
  })

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('climateQuestStreak')
    return saved ? Number.parseInt(saved, 10) : 0
  })

  useEffect(() => {
    localStorage.setItem('climateQuestChallenges', JSON.stringify(challenges))
  }, [challenges])

  useEffect(() => {
    localStorage.setItem('climateQuestPoints', totalPoints.toString())
  }, [totalPoints])

  useEffect(() => {
    localStorage.setItem('climateQuestStreak', streak.toString())
  }, [streak])

  const toggleChallenge = (id: number) => {
    setChallenges((prev) => {
      let shouldIncrementStreak = false

      const nextChallenges = prev.map((challenge) => {
        if (challenge.id !== id) {
          return challenge
        }

        const newCompleted = !challenge.completed

        if (newCompleted) {
          setTotalPoints((points) => points + challenge.points)
          shouldIncrementStreak = prev.every((item) => !item.completed)
        } else {
          setTotalPoints((points) => points - challenge.points)
        }

        return { ...challenge, completed: newCompleted }
      })

      if (shouldIncrementStreak) {
        setStreak((currentStreak) => currentStreak + 1)
      }

      return nextChallenges
    })
  }

  const getCategoryIcon = (category: Challenge['category']) => {
    const icons = {
      transport: '🚴',
      food: '🌱',
      energy: '⚡',
      waste: '♻️'
    }
    return icons[category]
  }

  const getLevel = () => {
    if (totalPoints < 100) return { level: 1, title: 'Eco Newbie' }
    if (totalPoints < 300) return { level: 2, title: 'Green Explorer' }
    if (totalPoints < 600) return { level: 3, title: 'Climate Champion' }
    if (totalPoints < 1000) return { level: 4, title: 'Sustainability Hero' }
    return { level: 5, title: 'Planet Guardian' }
  }

  const completedCount = challenges.filter(c => c.completed).length
  const { level, title } = getLevel()

  return (
    <div className="app">
      <header className="header">
        <h1>🌍 Climate Quest</h1>
        <p className="tagline">Small actions, big impact</p>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{totalPoints}</div>
          <div className="stat-label">Total Points</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{streak} 🔥</div>
          <div className="stat-label">Day Streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">Level {level}</div>
          <div className="stat-label">{title}</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{completedCount}/{challenges.length}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <section className="challenges">
        <h2>Daily Challenges</h2>
        <div className="challenge-grid">
          {challenges.map(challenge => (
            <div 
              key={challenge.id} 
              className={`challenge-card ${challenge.completed ? 'completed' : ''}`}
              onClick={() => toggleChallenge(challenge.id)}
            >
              <div className="challenge-header">
                <span className="challenge-icon">{getCategoryIcon(challenge.category)}</span>
                <span className="challenge-points">+{challenge.points} pts</span>
              </div>
              <h3>{challenge.title}</h3>
              <p className="challenge-description">{challenge.description}</p>
              <div className="challenge-impact">
                <span className="impact-badge">{challenge.impact}</span>
              </div>
              {challenge.completed && (
                <div className="completed-badge">✓ Completed</div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="info">
        <h3>How It Works</h3>
        <div className="info-grid">
          <div className="info-item">
            <div className="info-number">1</div>
            <p>Complete daily sustainability challenges</p>
          </div>
          <div className="info-item">
            <div className="info-number">2</div>
            <p>Earn points and level up</p>
          </div>
          <div className="info-item">
            <div className="info-number">3</div>
            <p>Build your streak and track impact</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>Together we can make a difference 🌱</p>
      </footer>
    </div>
  )
}

export default App
