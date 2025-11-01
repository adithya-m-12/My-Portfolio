import PropTypes from 'prop-types'
import clsx from 'classnames'

export function SkeletonLoader({ lines = 3 }) {
  return (
    <div className="w-full space-y-3">
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={clsx(
            'h-4 animate-pulse rounded-full bg-slate-200/80 dark:bg-slate-700/70',
            index === 0 ? 'w-3/4' : 'w-full',
          )}
        />
      ))}
    </div>
  )
}

SkeletonLoader.propTypes = {
  lines: PropTypes.number,
}


