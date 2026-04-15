"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Chapter, LeaderboardEntry } from "@/types/quiz"
import Leaderboard from "./Leaderboard"

interface LandingPageProps {
  chapters: Chapter[]
}

export default function LandingPage({ chapters }: LandingPageProps) {
  const [leaderboards, setLeaderboards] = useState<Record<string, LeaderboardEntry[]>>({})

  useEffect(() => {
    const boards: Record<string, LeaderboardEntry[]> = {}
    chapters.forEach((ch) => {
      try {
        const stored = localStorage.getItem(`quiz_leaderboard_${ch.id}`)
        if (stored) boards[ch.id] = JSON.parse(stored).slice(0, 3)
        else boards[ch.id] = []
      } catch {
        boards[ch.id] = []
      }
    })
    setLeaderboards(boards)
  }, [chapters])

  return (
    <div style={{
      background: 'linear-gradient(135deg, #030712 0%, #111827 50%, #030712 100%)',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      overflowX: 'hidden',
      maxWidth: '100vw'
    }}>

      {/* Hero */}
      <header style={{textAlign: 'center', padding: '30px 12px 20px'}}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '999px', padding: '6px 16px', marginBottom: '24px'
        }}>
          <span style={{width: '8px', height: '8px', borderRadius: '50%', background: '#4ade80', display: 'inline-block'}} />
          <span style={{color: 'rgba(255,255,255,0.7)', fontSize: '11px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase'}}>
            GIAIC · Agent Factory Exam Prep
          </span>
        </div>
        <h1 style={{
          fontSize: 'clamp(28px, 6vw, 72px)',
          fontWeight: 900, color: '#ffffff',
          marginBottom: '16px', lineHeight: 1.1, margin: '0 0 16px 0'
        }}>
          Agent Factory{' '}
          <span style={{
            background: 'linear-gradient(to right, #60a5fa, #a78bfa, #34d399)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            Quiz
          </span>
        </h1>
        <p style={{color: '#9ca3af', fontSize: 'clamp(14px, 2vw, 18px)', maxWidth: '500px', margin: '0 auto 24px', lineHeight: 1.6}}>
          Master AI-Native Development —{' '}
          <span style={{color: 'rgba(255,255,255,0.6)'}}>GIAIC Exam Preparation</span>
        </p>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px'}}>
          {['3 Chapters', '100 Questions each', '90s per question', 'Leaderboard'].map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.5)', borderRadius: '999px', padding: '4px 12px',
              fontSize: '12px'
            }}>
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Chapter cards */}
      <main style={{
        width: '100%',
        maxWidth: '1024px',
        margin: '0 auto',
        padding: '0 8px 16px',
        boxSizing: 'border-box'
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))',
          gap: '16px',
          width: '100%'
        }}>
          {chapters.map((chapter, i) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              topScores={leaderboards[chapter.id] ?? []}
              delay={i * 120}
            />
          ))}
        </div>
      </main>

      {/* FOOTER — directly after cards, no fixed, no spacer */}
      <footer style={{
        width: '100%',
        background: '#000000',
        borderTop: '2px solid #ffffff',
        padding: '10px 16px',
        textAlign: 'center'
      }}>
        <p style={{
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '10px',
          letterSpacing: '1px',
          textTransform: 'uppercase',
          margin: 0,
          textShadow: '0 0 10px rgba(255,255,255,0.5)'
        }}>
          ✦ Designed By : Azmat Ali · © 2026 GIAIC Agent Factory Quiz ✦
        </p>
      </footer>

    </div>
  )
}

function ChapterCard({
  chapter,
  topScores,
  delay,
}: {
  chapter: Chapter
  topScores: LeaderboardEntry[]
  delay: number
}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  const questionCount = chapter.questions.length || 100
  const estimatedMinutes = Math.ceil((questionCount * 1.5) / 60)

  return (
    <div style={{
      background: '#ffffff',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
      display: 'flex',
      flexDirection: 'column',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(32px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease'
    }}>
      {/* Gradient header */}
      <div style={{padding: '20px 20px 16px'}}
           className={`bg-gradient-to-br ${chapter.theme.gradient}`}>
        <span style={{
          background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)',
          borderRadius: '999px', padding: '4px 12px',
          color: '#ffffff', fontSize: '11px', fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '1px',
          display: 'inline-block', marginBottom: '12px'
        }}>
          Chapter {chapter.number}
        </span>
        <h2 style={{color: '#ffffff', fontWeight: 900, fontSize: '18px', lineHeight: 1.2, margin: '0 0 6px 0'}}>
          {chapter.title}
        </h2>
        <p style={{color: 'rgba(255,255,255,0.65)', fontSize: '13px', lineHeight: 1.5, margin: '0 0 12px 0'}}>
          {chapter.description}
        </p>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px'}}>
          <span style={{background: 'rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '11px', fontWeight: 600, padding: '4px 10px', borderRadius: '8px'}}>
            {questionCount} Questions
          </span>
          <span style={{background: 'rgba(255,255,255,0.15)', color: '#ffffff', fontSize: '11px', fontWeight: 600, padding: '4px 10px', borderRadius: '8px'}}>
            ~{estimatedMinutes} min
          </span>
        </div>
      </div>

      {/* Top scores */}
      <div style={{flex: 1, padding: '12px 16px', borderBottom: '1px solid #f3f4f6'}}>
        <p style={{fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px', color: '#9ca3af', margin: '0 0 10px 0'}}>
          🏆 Top Scores
        </p>
        <Leaderboard
          entries={topScores}
          themeText={chapter.theme.text}
          themeBadge={chapter.theme.badge}
          compact
        />
      </div>

      {/* CTA */}
      <div style={{padding: '12px 16px'}}>
        <Link
          href={`/quiz/${chapter.id}`}
          className={`block w-full py-3 rounded-xl text-white font-bold text-sm text-center transition-all hover:opacity-90 active:scale-[0.98] shadow-sm ${chapter.theme.button}`}
        >
          Start Quiz →
        </Link>
      </div>
    </div>
  )
}
