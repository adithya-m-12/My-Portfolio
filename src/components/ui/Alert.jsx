import PropTypes from 'prop-types'
import clsx from 'classnames'

const alertStyles = {
  success: 'border-emerald-400 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-200',
  info: 'border-sky-400 bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-200',
  warning: 'border-amber-400 bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
  error: 'border-rose-400 bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-200',
}

export function Alert({ type = 'info', title, message, onClose }) {
  return (
    <div
      role="alert"
      className={clsx(
        'flex items-start justify-between gap-4 rounded-lg border-l-4 p-4 shadow-sm transition-all',
        alertStyles[type],
      )}
    >
      <div>
        {title ? <p className="font-semibold">{title}</p> : null}
        {message ? <p className="text-sm opacity-90">{message}</p> : null}
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold uppercase tracking-wide opacity-70 hover:opacity-100"
        >
          Close
        </button>
      ) : null}
    </div>
  )
}

Alert.propTypes = {
  type: PropTypes.oneOf(['success', 'info', 'warning', 'error']),
  title: PropTypes.string,
  message: PropTypes.string,
  onClose: PropTypes.func,
}


