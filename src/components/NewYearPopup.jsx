import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ArrowRight } from 'lucide-react'

// Automatically stop showing on Monday, January 4, 2027 at 00:00 IST
const EXPIRY_DATE = new Date('2027-01-04T00:00:00+05:30')
const STORAGE_KEY = 'inpixel_newyear_2027_dismissed'

const SPARKLES = [
  { top: '10%', left: '12%', size: 6, color: '#8E4BEB', delay: 0 },
  { top: '18%', right: '14%', size: 8, color: '#4755E9', delay: 0.3 },
  { top: '72%', left: '8%', size: 5, color: '#4755E9', delay: 0.6 },
  { top: '65%', right: '10%', size: 7, color: '#8E4BEB', delay: 0.2 },
  { top: '38%', left: '6%', size: 4, color: '#c084fc', delay: 0.8 },
  { top: '30%', right: '8%', size: 5, color: '#818cf8', delay: 0.5 },
]

export default function NewYearPopup() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Do not show on or after Monday, Jan 4, 2027
    if (Date.now() >= EXPIRY_DATE.getTime()) return

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === 'true') return
    } catch {
      // Ignore storage access errors in restricted browsers
    }

    const timer = setTimeout(() => setIsOpen(true), 600)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleClose = () => {
    setIsOpen(false)
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // Ignore storage errors
    }
  }

  const handleStartProject = () => {
    handleClose()
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  if (Date.now() >= EXPIRY_DATE.getTime()) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="newyear-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="newyear-title"
        >
          <motion.div
            key="newyear-card"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl p-[1.5px] shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #8E4BEB, #4755E9)',
              boxShadow: '0 25px 60px -15px rgba(142, 75, 235, 0.45), 0 10px 30px -10px rgba(71, 85, 233, 0.35)',
            }}
          >
            <div className="relative rounded-[22.5px] bg-white px-7 py-9 sm:px-9 text-center overflow-hidden">
              {/* Soft background gradient glows */}
              <div
                className="absolute -top-20 -right-20 w-48 h-48 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: '#8E4BEB' }}
              />
              <div
                className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: '#4755E9' }}
              />

              {/* Subtle floating sparkle dots */}
              {SPARKLES.map((s, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.8, 1.2, 0.8] }}
                  transition={{
                    duration: 2.6,
                    delay: s.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    top: s.top,
                    left: s.left,
                    right: s.right,
                    width: s.size,
                    height: s.size,
                    background: s.color,
                  }}
                />
              ))}

              {/* Close button */}
              <button
                onClick={handleClose}
                aria-label="Close popup"
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer z-10"
              >
                <X size={18} />
              </button>

              {/* Icon badge */}
              <div className="relative z-10 flex justify-center mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #8E4BEB, #4755E9)',
                    boxShadow: '0 8px 24px rgba(142, 75, 235, 0.35)',
                  }}
                >
                  <Sparkles size={26} strokeWidth={2} />
                </div>
              </div>

              {/* Eyebrow pill */}
              <div className="relative z-10 mb-3">
                <span
                  className="inline-block text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                  style={{ color: '#4755E9', background: 'rgba(71, 85, 233, 0.08)' }}
                >
                  Inpixel Labs
                </span>
              </div>

              {/* Title */}
              <h2
                id="newyear-title"
                className="relative z-10 text-3xl sm:text-4xl font-black tracking-tight text-slate-900 mb-3 leading-tight"
              >
                Happy New Year{' '}
                <span className="text-gradient">2027!</span>
              </h2>

              {/* Message */}
              <p className="relative z-10 text-sm sm:text-base text-slate-500 leading-relaxed mb-7 max-w-xs mx-auto">
                Wishing you a bold, prosperous year ahead. Let&apos;s build something scalable and remarkable together in 2027.
              </p>

              {/* Actions */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-3 justify-center">
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleStartProject}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white btn-glow transition-all cursor-pointer"
                  style={{ background: 'linear-gradient(135deg, #8E4BEB, #4755E9)' }}
                >
                  Start a 2027 Project
                  <ArrowRight size={15} />
                </motion.button>

                <button
                  onClick={handleClose}
                  className="px-6 py-3 rounded-full text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  Explore Site
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
