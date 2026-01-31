import React from 'react'
import { motion } from 'framer-motion'
import { SDG } from '../config/sdgs'

interface SDGDetailModalProps {
  sdg: SDG
  onClose: () => void
}

export function SDGDetailModal({ sdg, onClose }: SDGDetailModalProps) {
  // Parse memory hint into emoji, main text, and think line
  const emojiMatch = sdg.memoryHint?.match(/^[\p{Emoji_Presentation}\p{Emoji}\u200d]+/u);
  const emoji = emojiMatch ? emojiMatch[0] : '💡';
  const firstLine = sdg.memoryHint?.split('\n')[0] || '';
  const mainText = firstLine.replace(/^[\p{Emoji_Presentation}\p{Emoji}\u200d]+\s*/u, '').trim();
  const thinkLine = sdg.memoryHint?.split('\n')[1] || '';

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 relative"
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Section */}
        <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-3 flex-1">
            <span className="inline-block w-12 h-12 bg-green-500 text-white rounded-full text-center leading-12 text-lg font-semibold flex-shrink-0">
              {sdg.id}
            </span>
            <h2 className="text-2xl font-bold text-gray-900">{sdg.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 flex-shrink-0 ml-2"
            aria-label="Close modal"
          >
            <span className="text-2xl font-bold leading-none">×</span>
          </button>
        </div>

        {/* Content Section */}
        <div className="space-y-6">
          {/* Official UN Link - Primary Button */}
          <div>
            <a
              href={sdg.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all duration-200 font-semibold shadow-md hover:shadow-lg"
              aria-label={`Learn more about ${sdg.title} on the official UN website`}
            >
              Visit Official UN SDG Page →
            </a>
          </div>

          {/* Memory Hint - Flash Card Style */}
          <div className="bg-gray-50 border-2 border-gray-300 rounded-2xl p-8 shadow-lg">
            <div className="flex flex-col items-center text-center space-y-5">
              {/* Large Emoji */}
              <div className="text-6xl leading-none" role="img" aria-label="Memory hint emoji">
                {emoji}
              </div>
              
              {/* Main Hint Text */}
              <div className="space-y-3 w-full">
                <p className="text-xl font-semibold text-gray-900 leading-relaxed px-2">
                  {mainText}
                </p>
                
                {/* Think: Line - Muted */}
                {thinkLine && (
                  <p className="text-base text-gray-600 leading-relaxed px-2">
                    {thinkLine}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
