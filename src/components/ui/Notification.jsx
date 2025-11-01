import PropTypes from 'prop-types'
import { AnimatePresence, motion } from 'framer-motion'

const variants = {
  success: 'border-emerald-400 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200',
  info: 'border-sky-400 bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-200',
  warning: 'border-amber-400 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
}

export function Notification({ open, message, type = 'info', onDismiss }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className={`fixed right-4 top-6 z-50 w-80 rounded-xl border p-4 shadow-lg ${variants[type]}`}
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
        >
          <div className="flex items-start justify-between gap-4">
            <p className="text-sm font-medium">{message}</p>
            <button
              type="button"
              onClick={onDismiss}
              className="text-xs font-semibold uppercase tracking-widest opacity-80 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

Notification.propTypes = {
  open: PropTypes.bool.isRequired,
  message: PropTypes.string,
  type: PropTypes.oneOf(['success', 'info', 'warning']),
  onDismiss: PropTypes.func,
}


