"use client"

interface FooterProps {
  colorClass?: string
  text?: string
}

export default function Footer({
  colorClass = "text-gray-400",
  text = "Designed by Azmat Ali",
}: FooterProps) {
  return (
    <footer className="w-full py-5 text-center border-t border-gray-100 mt-auto">
      <p className={`text-sm font-medium tracking-wide ${colorClass}`}>
        {text}
      </p>
    </footer>
  )
}
