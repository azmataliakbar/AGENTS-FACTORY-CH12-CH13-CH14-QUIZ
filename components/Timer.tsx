"use client"

import { useEffect, useState } from "react"

interface TimerProps {
  duration: number
  onTimeout: () => void
  isActive: boolean
  timerColor: string
  timerWarnColor: string
  timerDangerColor: string
}

export default function Timer({
  duration,
  onTimeout,
  isActive,
  timerColor,
  timerWarnColor,
  timerDangerColor,
}: TimerProps) {
  const [remaining, setRemaining] = useState(duration)

  useEffect(() => {
    setRemaining(duration)
  }, [duration])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setRemaining((prev) => {
        const next = prev - 1
        if (next <= 0) {
          clearInterval(interval)
          onTimeout()
          return 0
        }
        return next
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isActive, onTimeout])

  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60
  const timeStr = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
  const percentage = (remaining / duration) * 100

  let barColor = timerColor
  let textColor = "text-gray-700"
  let pulseClass = ""

  if (remaining <= 10) {
    barColor = timerDangerColor
    textColor = "text-red-600"
    pulseClass = "animate-pulse"
  } else if (remaining <= 30) {
    barColor = timerWarnColor
    textColor = "text-yellow-600"
  }

  return (
    <div className="flex items-center gap-2.5 min-w-[110px]">
      <div className="flex-1">
        <div className="w-full bg-gray-200 rounded-full h-2 mb-1 overflow-hidden">
          <div
            className={`h-2 rounded-full transition-all duration-1000 ${barColor} ${pulseClass}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <span className={`text-sm font-mono font-bold ${textColor} ${pulseClass}`}>
          ⏱ {timeStr}
        </span>
      </div>
    </div>
  )
}
