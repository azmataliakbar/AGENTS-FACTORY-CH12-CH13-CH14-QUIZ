"use client"

interface StudyNotesPanelProps {
  note: string
  isOpen: boolean
  onClose: () => void
  questionNumber: number
  themeText: string
}

function renderNote(note: string) {
  const lines = note.split("\n")
  return lines.map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <h3 key={i} className="font-bold text-gray-900 mt-4 mb-2 text-base">
          {line.replace(/\*\*/g, "")}
        </h3>
      )
    }
    if (line.startsWith("**") && line.includes("**")) {
      const parts = line.split(/\*\*(.*?)\*\*/g)
      return (
        <p key={i} className="text-gray-700 text-sm leading-relaxed mb-1">
          {parts.map((part, j) => (j % 2 === 1 ? <strong key={j}>{part}</strong> : part))}
        </p>
      )
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      return (
        <li key={i} className="text-gray-700 text-sm leading-relaxed ml-4 list-disc mb-1">
          {line.replace(/^[-*] /, "")}
        </li>
      )
    }
    if (line.startsWith("|")) {
      return (
        <code key={i} className="block text-xs bg-gray-100 rounded px-2 py-0.5 mb-0.5 font-mono text-gray-700">
          {line}
        </code>
      )
    }
    if (line.trim() === "") {
      return <div key={i} className="h-2" />
    }
    return (
      <p key={i} className="text-gray-700 text-sm leading-relaxed mb-1">
        {line}
      </p>
    )
  })
}

export default function StudyNotesPanel({
  note,
  isOpen,
  onClose,
  questionNumber,
  themeText,
}: StudyNotesPanelProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Slide-in panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <p className={`text-xs font-semibold uppercase tracking-widest ${themeText} mb-0.5`}>
              Study Notes
            </p>
            <h2 className="font-bold text-gray-900 text-lg">Question {questionNumber}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors text-gray-600 font-bold text-lg"
          >
            ×
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="prose prose-sm max-w-none">{renderNote(note)}</div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-gray-900 text-white rounded-xl font-semibold text-sm hover:bg-gray-700 transition-colors"
          >
            Close Notes
          </button>
        </div>
      </div>
    </>
  )
}
