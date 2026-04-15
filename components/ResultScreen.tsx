"use client"

import { useState, useEffect } from "react"
import { Chapter, LeaderboardEntry } from "@/types/quiz"
import Leaderboard from "./Leaderboard"

interface ResultScreenProps {
  chapter: Chapter
  score: number
  total: number
  timeTaken: number
  userName: string
  onRetry: () => void
  onHome: () => void
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}m ${String(s).padStart(2, "0")}s`
}

function getGrade(pct: number) {
  if (pct >= 90) return { label: "🏆 Expert", color: "bg-yellow-100 text-yellow-800 border-yellow-300", desc: "Outstanding mastery!" }
  if (pct >= 70) return { label: "⭐ Proficient", color: "bg-gray-100 text-gray-700 border-gray-300", desc: "Solid understanding." }
  if (pct >= 50) return { label: "📚 Learning", color: "bg-blue-100 text-blue-700 border-blue-300", desc: "Good progress!" }
  return { label: "💪 Keep Practicing", color: "bg-orange-100 text-orange-700 border-orange-300", desc: "Review and retry." }
}

export default function ResultScreen({
  chapter,
  score,
  total,
  timeTaken,
  userName,
  onRetry,
  onHome,
}: ResultScreenProps) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [saved, setSaved] = useState(false)
  const [displayScore, setDisplayScore] = useState(0)

  const percentage = Math.round((score / total) * 100)
  const wrong = total - score
  const grade = getGrade(percentage)
  const storageKey = `quiz_leaderboard_${chapter.id}`

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey)
      if (stored) setEntries(JSON.parse(stored))
    } catch {}
  }, [storageKey])

  // Animate score counter
  useEffect(() => {
    let current = 0
    const duration = 800
    const steps = 40
    const increment = score / steps
    const stepMs = duration / steps

    const interval = setInterval(() => {
      current = Math.min(current + increment, score)
      setDisplayScore(Math.round(current))
      if (current >= score) clearInterval(interval)
    }, stepMs)

    return () => clearInterval(interval)
  }, [score])

  function handleSave() {
    const now = new Date()
    const entry: LeaderboardEntry = {
      name: userName,
      score,
      total,
      percentage,
      date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      timeSeconds: timeTaken,
    }
    const updated = [...entries, entry]
      .sort((a, b) => b.percentage - a.percentage || a.timeSeconds - b.timeSeconds)
      .slice(0, 10)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    setEntries(updated)
    setSaved(true)
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-10 pb-16 space-y-6">
        {/* Score hero card */}
        <div className={`bg-gradient-to-br ${chapter.theme.gradient} rounded-2xl p-8 text-white text-center shadow-xl`}>
          <div className="inline-block bg-white/15 border border-white/25 rounded-full px-4 py-1 text-white/80 text-xs font-semibold uppercase tracking-widest mb-4">
            {chapter.title}
          </div>

          <div className="text-5xl sm:text-8xl font-black mb-1 tabular-nums leading-none">
            {displayScore}
            <span className="text-2xl sm:text-4xl font-bold text-white/50">/{total}</span>
          </div>
          <p className="text-white/70 text-sm mb-2">correct answers</p>

          <span className={`inline-block px-5 py-2 rounded-full font-bold text-sm border-2 ${grade.color} mb-4`}>
            {grade.label}
          </span>
          <p className="text-white/60 text-sm">{grade.desc}</p>

          <div className="mt-5 flex flex-wrap justify-center gap-4 text-sm">
            <div className="bg-white/10 rounded-xl px-4 py-2">
              <p className="text-white/60 text-xs mb-0.5">Score</p>
              <p className="text-white font-bold">{percentage}%</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2">
              <p className="text-white/60 text-xs mb-0.5">Correct</p>
              <p className="text-white font-bold text-green-300">{score}</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2">
              <p className="text-white/60 text-xs mb-0.5">Wrong</p>
              <p className="text-white font-bold text-red-300">{wrong}</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2">
              <p className="text-white/60 text-xs mb-0.5">Time</p>
              <p className="text-white font-bold">{formatTime(timeTaken)}</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-2">
              <p className="text-white/60 text-xs mb-0.5">Name</p>
              <p className="text-white font-bold truncate max-w-[100px]">{userName}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {!saved ? (
            <button
              onClick={handleSave}
              className={`py-3 px-4 rounded-xl font-bold text-white text-sm transition-all hover:opacity-90 active:scale-95 ${chapter.theme.button}`}
            >
              💾 Save Score
            </button>
          ) : (
            <div className="py-3 px-4 rounded-xl bg-green-50 border border-green-200 text-green-700 font-bold text-sm text-center flex items-center justify-center gap-1.5">
              ✅ Score Saved!
            </div>
          )}
          <button
            onClick={onRetry}
            className="py-3 px-4 rounded-xl font-bold text-gray-700 bg-white border-2 border-gray-200 text-sm hover:border-gray-400 transition-all active:scale-95"
          >
            🔄 Retry Chapter
          </button>
          <button
            onClick={onHome}
            className="py-3 px-4 rounded-xl font-bold text-gray-700 bg-white border-2 border-gray-200 text-sm hover:border-gray-400 transition-all active:scale-95"
          >
            🏠 All Chapters
          </button>
        </div>

        {/* Leaderboard */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="font-bold text-gray-900 text-lg mb-1">
            🏆 Leaderboard
          </h2>
          <p className="text-xs text-gray-400 mb-4">{chapter.title} · Top 10 scores</p>
          <Leaderboard
            entries={entries.slice(0, 10)}
            themeText={chapter.theme.text}
            themeBadge={chapter.theme.badge}
          />
        </div>
      </main>

      <footer style={{
        backgroundColor: '#000000',
        borderTop: '3px solid #ffffff',
        padding: '20px 16px',
        textAlign: 'center',
        width: '100%'
      }}>
        <p style={{
          color: '#ffffff',
          fontWeight: '900',
          fontSize: '16px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          margin: 0
        }}>
          ✦ DESIGNED BY : AZMAT ALI ✦
        </p>
      </footer>
    </div>
  )
}
