import React from 'react'
import { SDGGrid } from '../components/SDGGrid'
import { PrimaryCTAButton } from '../components/PrimaryCTAButton'

interface SustainIQHomeProps {
  onStartQuiz: () => void
}

export default function SustainIQHome({ onStartQuiz }: SustainIQHomeProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-16 bg-white rounded-lg shadow-sm p-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          SustainIQ
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Learn about the 17 UN Sustainable Development Goals through interactive quizzes and educational content.
          Play, learn, and make a difference for our planet.
        </p>
      </div>

      {/* SDG Exploration Section */}
      <div className="max-w-7xl mx-auto mb-16 bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Explore the Sustainable Development Goals
        </h2>
        <SDGGrid />
      </div>

      {/* Quiz Entry Section */}
      <div className="max-w-md mx-auto text-center bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">
          Ready to Test Your Knowledge?
        </h2>
        <PrimaryCTAButton
          label="Start SustainIQ Quiz"
          onClick={() => {
            // TODO: Navigate to existing quiz route
            onStartQuiz()
          }}
        />
      </div>
    </div>
  )
}