"use client"

import { useState, useCallback, useEffect } from "react"
import { Question, ChapterTheme } from "@/types/quiz"
import OptionCard from "./OptionCard"
import StudyNotesPanel from "./StudyNotesPanel"

type OptionKey = "A" | "B" | "C" | "D"
type AnswerState = "unanswered" | "correct" | "wrong"

interface QuizCardProps {
  question: Question
  questionIndex: number
  total: number
  theme: ChapterTheme
  onNext: (isCorrect: boolean) => void
  isTimedOut?: boolean
}

export default function QuizCard({
  question,
  questionIndex,
  total,
  theme,
  onNext,
  isTimedOut = false,
}: QuizCardProps) {
  const [selected, setSelected] = useState<OptionKey | null>(null)
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered")
  const [notesOpen, setNotesOpen] = useState(false)
  const [explanationVisible, setExplanationVisible] = useState(false)

  const answered = answerState !== "unanswered" || isTimedOut

  const handleSelect = useCallback(
    (option: OptionKey) => {
      if (answered) return
      setSelected(option)
      const isCorrect = option === question.correct
      setAnswerState(isCorrect ? "correct" : "wrong")
      setTimeout(() => setExplanationVisible(true), 200)
    },
    [answered, question.correct]
  )

  // Show explanation when timer runs out
  useEffect(() => {
    if (isTimedOut) {
      setTimeout(() => setExplanationVisible(true), 200)
    }
  }, [isTimedOut])

  function getOptionState(option: OptionKey) {
    if (!answered) return "default"
    if (isTimedOut && !selected) {
      if (option === question.correct) return "revealed"
      return "disabled"
    }
    if (option === selected) {
      return answerState === "correct" ? "correct" : "wrong"
    }
    if (option === question.correct) return "revealed"
    return "disabled"
  }

  const isCorrectAnswer = answerState === "correct" && !isTimedOut

  return (
    <>
      <StudyNotesPanel
        note={question.studyNote}
        isOpen={notesOpen}
        onClose={() => setNotesOpen(false)}
        questionNumber={questionIndex + 1}
        themeText={theme.text}
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden" style={{width: '100%', maxWidth: '100%', boxSizing: 'border-box'}}>
        {/* Question header */}
        <div className="p-5 sm:p-6 border-b border-gray-100">
          <div className="flex items-start justify-between gap-3 mb-3">
            <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full ${theme.badge}`}>
              Q{questionIndex + 1} / {total}
            </span>
            <button
              onClick={() => setNotesOpen(true)}
              className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border-2 ${theme.text} border-current hover:opacity-70 transition-opacity flex-shrink-0`}
            >
              📖 Study Notes
            </button>
          </div>
          <p className="text-gray-900 font-semibold leading-relaxed" style={{fontSize: 'clamp(14px, 3vw, 22px)'}}>
            {question.question}
          </p>
        </div>

        {/* Options */}
        <div className="p-5 sm:p-6 space-y-3">
          {(["A", "B", "C", "D"] as OptionKey[]).map((key) => (
            <OptionCard
              key={key}
              label={key}
              text={question.options[key]}
              state={getOptionState(key)}
              onClick={() => handleSelect(key)}
              chapterTheme={theme}
            />
          ))}

          {/* Timed out message */}
          {isTimedOut && !selected && (
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-800 font-medium flex items-center gap-2">
              <span>⏱</span>
              <span>Time&apos;s up! The correct answer has been revealed above.</span>
            </div>
          )}

          {/* Result banner */}
          {answered && selected && (
            <div className={`p-3 rounded-xl text-sm font-semibold flex items-center gap-2 ${
              isCorrectAnswer
                ? "bg-green-50 border border-green-200 text-green-800"
                : "bg-red-50 border border-red-200 text-red-800"
            }`}>
              <span>{isCorrectAnswer ? "✅" : "❌"}</span>
              <span>{isCorrectAnswer ? "Correct! Well done." : `Incorrect. The correct answer is ${question.correct}.`}</span>
            </div>
          )}

          {/* Explanation */}
          {answered && explanationVisible && (
            <div className={`p-4 bg-gray-50 border border-gray-200 rounded-xl transition-all duration-300`}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                Explanation
              </p>
              <p className="text-sm text-gray-700 leading-relaxed">{question.explanation}</p>
            </div>
          )}
        </div>

        {/* Next / Results button */}
        {answered && (
          <div className="px-5 sm:px-6 pb-5 sm:pb-6">
            <button
              onClick={() => onNext(isCorrectAnswer)}
              className={`w-full py-3.5 rounded-xl font-bold text-white text-base transition-all duration-200 hover:opacity-90 active:scale-[0.98] ${theme.button}`}
            >
              {questionIndex + 1 >= total ? "🏁 See My Results" : "Next Question →"}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
