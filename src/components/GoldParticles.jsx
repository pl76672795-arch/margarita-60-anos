import { motion } from 'framer-motion'

const MOTES = [
  { left: '8%', top: '12%', size: 6, dur: 9, delay: 0 },
  { left: '22%', top: '34%', size: 4, dur: 11, delay: 1.2 },
  { left: '78%', top: '18%', size: 7, dur: 10, delay: 0.6 },
  { left: '88%', top: '44%', size: 5, dur: 12, delay: 2.1 },
  { left: '14%', top: '68%', size: 6, dur: 10, delay: 1.5 },
  { left: '66%', top: '76%', size: 4, dur: 8.5, delay: 0.9 },
  { left: '42%', top: '24%', size: 5, dur: 13, delay: 2.5 },
  { left: '91%', top: '82%', size: 6, dur: 9.5, delay: 1.8 },
]

export default function GoldParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {MOTES.map((m, i) => (
        <motion.span
          key={i}
          style={{ left: m.left, top: m.top, width: m.size, height: m.size }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.18, 0.72, 0.18],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: m.dur,
            repeat: Infinity,
            delay: m.delay,
            ease: 'easeInOut',
          }}
          className="absolute rounded-full bg-gold-light shadow-[0_0_12px_rgba(244,220,150,0.85)]"
        />
      ))}
    </div>
  )
}
