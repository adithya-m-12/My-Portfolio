import PropTypes from 'prop-types'
import { motion } from 'framer-motion'
import { StatusPill } from './legacy/StatusPill.jsx'

export function Hero({ onNavigate }) {
  return (
    <section id="home" className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-24 pt-20">
      <div className="flex flex-wrap items-center gap-4">
        <StatusPill label="Open to opportunities" active />
      </div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-center">
        <div className="space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl font-bold text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-100"
          >
            Computer Science Student <span className="text-sky-500">building AI-powered experiences.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg text-slate-600 dark:text-slate-300"
          >
            Hi, I&apos;m Adithya M — I craft intelligent tools that blend machine learning, backend systems, and thoughtful design. I love transforming raw data into actionable applications that feel delightful to use.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white shadow-lg shadow-sky-500/30 transition hover:bg-sky-600"
            >
              View Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold uppercase tracking-widest text-slate-600 transition hover:border-slate-400 dark:border-slate-700 dark:text-slate-200"
            >
              Contact Me
            </button>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-slate-100 p-6 shadow-xl dark:border-slate-700 dark:from-slate-800 dark:via-slate-900 dark:to-slate-900"
        >
          <ul className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <li className="flex items-center justify-between">
              <span className="font-semibold">Email</span>
              <a href="mailto:adithya1505.m@gmail.com" className="text-sky-500 hover:underline">
                adithya1505.m@gmail.com
              </a>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-semibold">LinkedIn</span>
              <a
                href="https://linkedin.com/in/adithyam012"
                target="_blank"
                rel="noreferrer"
                className="text-sky-500 hover:underline"
              >
                linkedin.com/in/adithyam012
              </a>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-semibold">GitHub</span>
              <a
                href="https://github.com/adithya-m-12"
                target="_blank"
                rel="noreferrer"
                className="text-sky-500 hover:underline"
              >
                github.com/adithya-m-12
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

Hero.propTypes = {
  onNavigate: PropTypes.func.isRequired,
}


