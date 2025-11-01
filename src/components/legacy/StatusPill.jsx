import { PureComponent } from 'react'
import PropTypes from 'prop-types'
import clsx from 'classnames'

// PureComponent avoids unnecessary re-renders when props remain shallowly equal
export class StatusPill extends PureComponent {
  render() {
    const { label, active } = this.props
    return (
      <span
        className={clsx(
          'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest transition',
          active
            ? 'border-emerald-400 bg-emerald-100/80 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-200'
            : 'border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400',
        )}
      >
        <span className={clsx('h-2 w-2 rounded-full', active ? 'bg-emerald-500' : 'bg-slate-400')} />
        {label}
      </span>
    )
  }
}

StatusPill.propTypes = {
  label: PropTypes.string.isRequired,
  active: PropTypes.bool,
}

StatusPill.defaultProps = {
  active: false,
}


