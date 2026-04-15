"use client"

import { useParams, useSearchParams, useRouter } from "next/navigation"
import { Suspense } from "react"
import { chapter12 } from "@/data/chapter12"
import { chapter13 } from "@/data/chapter13"
import { chapter14 } from "@/data/chapter14"
import { Chapter } from "@/types/quiz"
import ResultScreen from "@/components/ResultScreen"

const chapters: Record<string, Chapter> = {
  ch12: chapter12,
  ch13: chapter13,
  ch14: chapter14,
}

function ResultsContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()

  const chapterId = params.chapter as string
  const chapter = chapters[chapterId]

  const score = parseInt(searchParams.get("score") ?? "0", 10)
  const total = parseInt(searchParams.get("total") ?? "100", 10)
  const timeTaken = parseInt(searchParams.get("time") ?? "0", 10)
  const userName = searchParams.get("name") ?? "Anonymous"

  if (!chapter) {
    return (
      <div className="flex items-center justify-center bg-gray-50 py-20">
        <div className="text-center p-8">
          <p className="text-5xl mb-4">🤔</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-3">Chapter not found</h1>
          <button
            onClick={() => router.push("/")}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <ResultScreen
      chapter={chapter}
      score={score}
      total={total}
      timeTaken={timeTaken}
      userName={userName}
      onRetry={() => router.push(`/quiz/${chapterId}`)}
      onHome={() => router.push("/")}
    />
  )
}

export default function ResultsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center bg-gray-50 py-20">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-gray-400 font-semibold">Loading results...</p>
          </div>
        </div>
      }
    >
      <ResultsContent />
    </Suspense>
  )
}
