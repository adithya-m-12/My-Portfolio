import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext.jsx'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ onNavigate }) {
  const { mode, toggleTheme, openDrawer } = useTheme()

  return (
    <header className="sticky top-0 z-30 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-3xl border border-slate-200 bg-white/80 px-6 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('home')}
          className="text-lg font-semibold text-slate-900 dark:text-slate-100"
        >
          Adithya M
        </motion.button>
        <div className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <motion.button
              key={item.id}
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => onNavigate(item.id)}
              className="text-sm font-medium text-slate-500 transition hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </motion.button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest shadow-sm transition hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {mode === 'light' ? 'Dark' : 'Light'} Mode
          </button>
          <button
            type="button"
            onClick={openDrawer}
            className="rounded-full border border-slate-200 bg-white p-2 text-xs font-semibold uppercase tracking-widest shadow-sm transition hover:border-slate-400 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Menu
          </button>
        </div>
      </nav>
    </header>
  )
}

Navbar.propTypes = {
  onNavigate: PropTypes.func.isRequired,
}


