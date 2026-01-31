import React from 'react'

interface SDGCardProps {
  id: number
  title: string
  onClick: () => void
}

export function SDGCard({ id, title, onClick }: SDGCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer min-h-[140px] flex items-center justify-center"
    >
      <div className="flex flex-col items-center text-center w-full">
        <span className="inline-block w-12 h-12 bg-green-500 text-white rounded-full text-center leading-12 text-base font-bold mb-3 transition-colors hover:bg-green-600">
          {id}
        </span>
        <h3 className="text-base font-semibold text-gray-900 leading-tight">
          {title}
        </h3>
      </div>
    </div>
  )
}