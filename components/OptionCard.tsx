"use client"

import type { ReactNode } from "react"
import { ChapterTheme } from "@/types/quiz"

interface OptionCardProps {
  label: "A" | "B" | "C" | "D"
  text: string
  state: "default" | "correct" | "wrong" | "revealed" | "disabled"
  onClick: () => void
  chapterTheme: ChapterTheme
}

export default function OptionCard({ label, text, state, onClick, chapterTheme }: OptionCardProps) {
  const labelBg: Record<string, string> = {
    A: "bg-blue-100 text-blue-700",
    B: "bg-purple-100 text-purple-700",
    C: "bg-emerald-100 text-emerald-700",
    D: "bg-orange-100 text-orange-700",
  }

  let containerClass =
    "relative flex items-start gap-2 p-3 rounded-xl border-2 transition-all duration-200 w-full " as string

  let labelClass =
    "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm "

  let icon: ReactNode = null
  let statusTag: ReactNode = null

  switch (state) {
    case "correct":
      containerClass += `${chapterTheme.correct} cursor-default shadow-sm`
      labelClass += "bg-green-500 text-white"
      icon = <span className="flex-shrink-0 text-green-600 text-xl">✅</span>
      statusTag = (
        <span style={{fontSize: '10px'}} className="font-bold text-green-700 bg-green-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
          ✓ OK
        </span>
      )
      break
    case "wrong":
      containerClass += `${chapterTheme.wrong} cursor-default shadow-sm`
      labelClass += "bg-red-500 text-white"
      icon = <span className="flex-shrink-0 text-red-600" style={{fontSize: '16px'}}>❌</span>
      statusTag = (
        <span style={{fontSize: '10px'}} className="font-bold text-red-700 bg-red-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
          ✗ No
        </span>
      )
      break
    case "revealed":
      containerClass += "bg-green-50 border-green-500 cursor-default shadow-sm"
      labelClass += "bg-green-500 text-white"
      icon = <span className="flex-shrink-0 text-green-600" style={{fontSize: '16px'}}>✅</span>
      statusTag = (
        <span style={{fontSize: '10px'}} className="font-bold text-green-700 bg-green-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
          Ans
        </span>
      )
      break
    case "disabled":
      containerClass += "bg-gray-50 border-gray-200 cursor-default opacity-50"
      labelClass += labelBg[label]
      break
    default:
      containerClass += `bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm cursor-pointer`
      labelClass += labelBg[label]
  }

  return (
    <div className={containerClass} style={{boxSizing: 'border-box', overflow: 'hidden'}} onClick={state === "default" ? onClick : undefined}>
      <div className={labelClass} style={{flexShrink: 0, width: '28px', height: '28px', fontSize: '12px'}}>{label}</div>
      <span className="text-gray-800 leading-relaxed flex-1" style={{fontSize: 'clamp(12px, 3vw, 15px)', paddingTop: '2px', minWidth: 0, wordBreak: 'break-word'}}>{text}</span>
      <div style={{display: 'flex', alignItems: 'center', gap: '4px', flexShrink: 0}}>
        {statusTag}
        {icon}
      </div>
    </div>
  )
}
