"use client"

import { useState, useCallback, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { chapter12 } from "@/data/chapter12"
import { chapter13 } from "@/data/chapter13"
import { chapter14 } from "@/data/chapter14"
import { Chapter } from "@/types/quiz"
import QuizCard from "@/components/QuizCard"
import Timer from "@/components/Timer"
import ProgressBar from "@/components/ProgressBar"

const chapters: Record<string, Chapter> = {
  ch12: chapter12,
  ch13: chapter13,
  ch14: chapter14,
}

const TIMER_DURATION = 90

interface QuizState {
  currentIndex: number
  score: number
  isTimedOut: boolean
  timerKey: number
  timerActive: boolean
  startTime: number
}

export default function QuizPage() {
  const params = useParams()
  const router = useRouter()
  const chapterId = params.chapter as string
  const chapter = chapters[chapterId]

  const [userName, setUserName] = useState("")
  const [nameSubmitted, setNameSubmitted] = useState(false)
  const [nameInput, setNameInput] = useState("")

  const [state, setState] = useState<QuizState>({
    currentIndex: 0,
    score: 0,
    isTimedOut: false,
    timerKey: 0,
    timerActive: false,
    startTime: Date.now(),
  })

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleTimeout = useCallback(() => {
    setState((prev) => ({ ...prev, isTimedOut: true, timerActive: false }))
  }, [])

  const handleNext = useCallback(
    (isCorrect: boolean) => {
      setState((prev) => {
        const nextIndex = prev.currentIndex + 1
        const newScore = isCorrect ? prev.score + 1 : prev.score

        if (nextIndex >= chapter.questions.length) {
          const timeTaken = Math.floor((Date.now() - prev.startTime) / 1000)
          const searchParams = new URLSearchParams({
            score: String(newScore),
            total: String(chapter.questions.length),
            time: String(timeTaken),
            name: userName,
          })
          router.push(`/results/${chapterId}?${searchParams.toString()}`)
          return prev
        }

        return {
          ...prev,
          currentIndex: nextIndex,
          score: newScore,
          isTimedOut: false,
          timerKey: prev.timerKey + 1,
          timerActive: true,
        }
      })
    },
    [chapter.questions.length, chapterId, router, userName]
  )

  if (!chapter) {
    return (
      <div className="flex items-center justify-center bg-gray-50 py-20">
        <div className="text-center p-8">
          <p className="text-5xl mb-4">🤔</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">Chapter not found</h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  // Name entry screen
  if (!nameSubmitted) {
    return (
      <div style={{background: '#f9fafb', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', boxSizing: 'border-box', overflowX: 'hidden'}}>
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          border: '1px solid #f3f4f6',
          padding: '20px 16px',
          width: '100%',
          maxWidth: '440px',
          boxSizing: 'border-box',
          textAlign: 'center'
        }}>
          {/* Chapter badge */}
          <div className={`bg-gradient-to-br ${chapter.theme.gradient}`} style={{
            width: '56px', height: '56px', borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 900, fontSize: '22px',
            margin: '0 auto 16px', boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
          }}>
            {chapter.number}
          </div>

          <h1 style={{
            fontSize: 'clamp(18px, 5vw, 28px)',
            fontWeight: 900, color: '#111827',
            margin: '0 0 6px 0', lineHeight: 1.2
          }}>
            {chapter.title}
          </h1>

          <p style={{
            fontSize: 'clamp(12px, 3vw, 15px)',
            color: '#9ca3af', margin: '0 0 12px 0', lineHeight: 1.5
          }}>
            {chapter.description}
          </p>

          {/* Badges */}
          <div style={{display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', width: '100%', marginBottom: '16px'}}>
            <span className={chapter.theme.badge} style={{fontSize: '12px', fontWeight: 600, padding: '4px 10px', borderRadius: '8px', textAlign: 'center'}}>
              {chapter.questions.length} Questions
            </span>
            <span className={chapter.theme.badge} style={{fontSize: '12px', fontWeight: 600, padding: '4px 10px', borderRadius: '8px', textAlign: 'center'}}>
              90 sec / question
            </span>
          </div>

          <label style={{display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '8px', textAlign: 'left'}}>
            Enter your name to begin
          </label>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && nameInput.trim()) {
                setUserName(nameInput.trim())
                setNameSubmitted(true)
                setState((prev) => ({ ...prev, timerActive: true, startTime: Date.now() }))
              }
            }}
            placeholder="Your name..."
            maxLength={30}
            style={{width: '100%', boxSizing: 'border-box', maxWidth: '100%', border: '2px solid #e5e7eb', borderRadius: '12px', padding: '12px 14px', fontSize: '15px', color: '#1f2937', fontWeight: 500, outline: 'none', marginBottom: '12px', display: 'block'}}
            autoFocus
          />
          <button
            onClick={() => {
              if (!nameInput.trim()) return
              setUserName(nameInput.trim())
              setNameSubmitted(true)
              setState((prev) => ({ ...prev, timerActive: true, startTime: Date.now() }))
            }}
            disabled={!nameInput.trim()}
            className={chapter.theme.button}
            style={{width: '100%', boxSizing: 'border-box', padding: '14px', borderRadius: '12px', fontWeight: 700, color: '#ffffff', fontSize: '16px', border: 'none', cursor: 'pointer', opacity: nameInput.trim() ? 1 : 0.4}}
          >
            Start Quiz →
          </button>
        </div>
      </div>
    )
  }

  const currentQuestion = chapter.questions[state.currentIndex]

  return (
    <div className={`flex flex-col ${chapter.theme.bg}`} style={{overflowX: 'hidden', maxWidth: '100vw', width: '100%'}}>
      {/* Sticky header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-2xl mx-auto px-2 py-2" style={{display: 'flex', flexWrap: 'wrap', gap: '4px', alignItems: 'center', justifyContent: 'space-between'}}>
          {/* Row 1 left: back arrow + chapter info */}
          <div style={{display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0}}>
            <button
              onClick={() => router.push("/")}
              className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
              style={{fontSize: '18px', lineHeight: 1}}
              title="Back to chapters"
            >
              ←
            </button>
            <div style={{minWidth: 0}}>
              <p style={{fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0}} className={chapter.theme.text}>
                Ch{chapter.number} · Q{state.currentIndex + 1}/{chapter.questions.length}
              </p>
              <p style={{fontSize: '11px', fontWeight: 600, color: '#374151', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '120px'}}>
                👤 {userName} · <span className={chapter.theme.text}>{state.score} pts</span>
              </p>
            </div>
          </div>

          {/* Row 1 right: timer */}
          <Timer
            key={state.timerKey}
            duration={TIMER_DURATION}
            onTimeout={handleTimeout}
            isActive={state.timerActive && !state.isTimedOut}
            timerColor={chapter.theme.timer}
            timerWarnColor={chapter.theme.timerWarn}
            timerDangerColor={chapter.theme.timerDanger}
          />
        </div>

        {/* Progress bar */}
        <div className="max-w-2xl mx-auto px-2 pb-2">
          <ProgressBar
            current={state.currentIndex}
            total={chapter.questions.length}
            barColorClass={chapter.theme.timer}
          />
        </div>
      </header>

      {/* Quiz content */}
      <main style={{flex: 1, width: '100%', maxWidth: '672px', margin: '0 auto', padding: '8px', boxSizing: 'border-box', overflowX: 'hidden'}}>
        <QuizCard
          key={state.currentIndex}
          question={currentQuestion}
          questionIndex={state.currentIndex}
          total={chapter.questions.length}
          theme={chapter.theme}
          onNext={handleNext}
          isTimedOut={state.isTimedOut}
        />
      </main>

      <footer style={{
        backgroundColor: '#000000',
        borderTop: '2px solid #ffffff',
        padding: '6px 8px',
        textAlign: 'center',
        width: '100%'
      }}>
        <p style={{
          color: '#ffffff',
          fontWeight: 700,
          fontSize: '9px',
          letterSpacing: '0px',
          textTransform: 'uppercase',
          margin: 0,
          whiteSpace: 'nowrap',
          overflow: 'hidden'
        }}>
          Designed By : Azmat Ali © 2026
        </p>
      </footer>
    </div>
  )
}
