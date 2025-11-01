import PropTypes from 'prop-types'

export function ProgressBar({ value, label }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-300">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 transition-all dark:from-sky-500 dark:via-sky-400 dark:to-sky-300"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

ProgressBar.propTypes = {
  value: PropTypes.number.isRequired,
  label: PropTypes.string.isRequired,
}


