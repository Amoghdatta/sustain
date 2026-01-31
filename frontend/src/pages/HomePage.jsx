import React, { useState, useEffect } from 'react'
import { AnimatedNavbar } from '../components/AnimatedNavbar'
import { HeroSection } from '../components/HeroSection'

export default function HomePage({ onStartQuiz }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <AnimatedNavbar scrolled={scrolled} />
      <HeroSection onStartQuiz={onStartQuiz} />
    </>
  )
}
