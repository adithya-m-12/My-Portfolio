import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 280)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-8 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-white shadow-xl shadow-sky-500/30 transition hover:bg-sky-600"
    >
      ↑ Back to top
    </motion.button>
  )
}


