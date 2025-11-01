import { useState } from 'react'
import { motion } from 'framer-motion'
import { useProjects } from '../hooks/useProjects.js'
import { ProjectCard } from '../components/ProjectCard.jsx'
import { Modal } from '../components/ui/Modal.jsx'
import { Spinner } from '../components/ui/Spinner.jsx'
import { SkeletonLoader } from '../components/ui/SkeletonLoader.jsx'
import { ProgressBar } from '../components/ui/ProgressBar.jsx'

export function ProjectsSection() {
  const { projects, tags, loading, progress } = useProjects()
  const [selectedProject, setSelectedProject] = useState(null)

  const handleSelectProject = (project) => {
    setSelectedProject(project)
  }

  const handleCloseModal = () => setSelectedProject(null)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Projects</h2>
        </div>
        {loading ? (
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-slate-200 bg-white/70 p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
            <Spinner label="Fetching portfolio" />
            <div className="w-full max-w-md">
              <ProgressBar value={progress} label="Loading projects" />
            </div>
            <SkeletonLoader lines={5} />
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:border-slate-700 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <motion.div layout className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={handleSelectProject} />
              ))}
            </motion.div>
          </>
        )}
      </div>
      <Modal open={Boolean(selectedProject)} onClose={handleCloseModal} title={selectedProject?.title}>
        <p>{selectedProject?.description}</p>
        <div className="flex flex-wrap gap-2">
          {selectedProject?.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>
        <a
          href={selectedProject?.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center text-sm font-semibold text-sky-500 hover:text-sky-600"
        >
          View repository ↗
        </a>
      </Modal>
    </section>
  )
}


