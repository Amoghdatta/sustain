import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sdgs, SDG } from '../config/sdgs'
import { SDGCard } from './SDGCard'
import { SDGDetailModal } from './SDGDetailModal'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}

export function SDGGrid() {
  const [selectedSDG, setSelectedSDG] = useState<SDG | null>(null)

  return (
    <>
      <motion.div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
          gap: '16px'
        }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {sdgs.map((sdg) => (
          <motion.div 
            key={sdg.id} 
            variants={itemVariants}
            style={{ width: 'auto' }}
          >
            <SDGCard
              id={sdg.id}
              title={sdg.title}
              onClick={() => setSelectedSDG(sdg)}
            />
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedSDG && (
          <SDGDetailModal
            sdg={selectedSDG}
            onClose={() => setSelectedSDG(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}