import React from 'react'

interface PrimaryCTAButtonProps {
  label: string
  onClick: () => void
}

export function PrimaryCTAButton({ label, onClick }: PrimaryCTAButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold text-lg rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors duration-200 shadow-lg hover:shadow-xl"
      aria-label={label}
    >
      {label}
    </button>
  )
}