import { Component } from 'react'
import PropTypes from 'prop-types'

// Class component to demonstrate lifecycle methods
export class DigitalClock extends Component {
  constructor(props) {
    super(props)
    this.state = {
      now: new Date(),
    }
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ now: new Date() })
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timer)
  }

  render() {
    const { label } = this.props
    const { now } = this.state
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {label}
        </p>
        <p className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {now.toLocaleTimeString()}
        </p>
      </div>
    )
  }
}

DigitalClock.propTypes = {
  label: PropTypes.string,
}

DigitalClock.defaultProps = {
  label: 'Live Clock',
}


