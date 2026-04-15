export interface ChapterTheme {
  primary: string
  secondary: string
  gradient: string
  bg: string
  text: string
  badge: string
  button: string
  correct: string
  wrong: string
  timer: string
  timerWarn: string
  timerDanger: string
}

export interface Question {
  id: number
  question: string
  options: { A: string; B: string; C: string; D: string }
  correct: 'A' | 'B' | 'C' | 'D'
  explanation: string
  studyNote: string
}

export interface Chapter {
  id: string
  number: number
  title: string
  description: string
  theme: ChapterTheme
  questions: Question[]
  comingSoon?: boolean
}

export interface LeaderboardEntry {
  name: string
  score: number
  total: number
  percentage: number
  date: string
  timeSeconds: number
}
