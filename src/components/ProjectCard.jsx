import PropTypes from 'prop-types'
import { motion } from 'framer-motion'

export function ProjectCard({ project, onSelect }) {
  return (
    <motion.article
      layout
      whileHover={{ y: -6 }}
      className="group flex flex-col rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:border-sky-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900/60"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100">{project.title}</h3>
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {project.status}
        </span>
      </div>
      <p className="mt-3 flex-1 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 transition group-hover:bg-sky-50 group-hover:text-sky-500 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-semibold text-sky-500 transition hover:text-sky-600"
        >
          View on GitHub
        </a>
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-sm font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-300"
        >
          Details
        </button>
      </div>
    </motion.article>
  )
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
    github: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func.isRequired,
}


