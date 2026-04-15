"use client"

import { LeaderboardEntry } from "@/types/quiz"

interface LeaderboardProps {
  entries: LeaderboardEntry[]
  themeText: string
  themeBadge: string
  compact?: boolean
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}m ${s}s`
}

export default function Leaderboard({ entries, themeText, themeBadge, compact = false }: LeaderboardProps) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-4 text-gray-400 text-sm italic">
        No scores yet — be the first!
      </div>
    )
  }

  const medals = ["🥇", "🥈", "🥉"]

  return (
    <div className="space-y-2">
      {entries.map((entry, index) => (
        <div
          key={index}
          className={`flex items-center justify-between rounded-xl px-3 py-2.5 ${
            index === 0
              ? "bg-yellow-50 border border-yellow-200"
              : index === 1
              ? "bg-gray-50 border border-gray-200"
              : "bg-gray-50"
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg w-7 flex-shrink-0">
              {medals[index] ?? <span className="text-sm font-bold text-gray-400">{index + 1}</span>}
            </span>
            <div className="min-w-0">
              <p className={`font-semibold text-gray-800 truncate ${compact ? "text-xs" : "text-sm"}`}>
                {entry.name}
              </p>
              {!compact && (
                <p className="text-xs text-gray-400">
                  {entry.date} · {formatTime(entry.timeSeconds)}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0 ml-2">
            <span className={`font-bold text-xs px-2.5 py-1 rounded-lg whitespace-nowrap ${themeBadge}`}>
              {entry.score}/{entry.total}
            </span>
            {!compact && (
              <span className="text-xs font-bold text-gray-500">
                {entry.percentage}%
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
