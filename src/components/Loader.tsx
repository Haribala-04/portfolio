import { motion } from 'framer-motion'

export function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="status"
      aria-label="Loading"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="font-display text-5xl font-bold text-white"
      >
        H<span className="text-neon-cyan">B</span>
      </motion.div>
      <div className="mt-6 h-0.5 w-40 overflow-hidden rounded bg-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
