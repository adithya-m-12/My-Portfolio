import { Fragment } from 'react'
import { DigitalClock } from '../components/legacy/DigitalClock.jsx'
import { ProgressBar } from '../components/ui/ProgressBar.jsx'

const EDUCATION = [
  {
    school: 'Jain (Deemed-to-be University)',
    program: 'B.Tech in Computer Science and Engineering',
    cgpa: '8.0 CGPA',
    year: '2021 - Present',
  },
]

const SKILLS = [
  { label: 'Python', value: 90 },
  { label: 'Machine Learning', value: 85 },
  { label: 'React & TypeScript', value: 80 },
  { label: 'Data Pipelines', value: 75 },
]

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">About Adithya</h2>
          <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Computer Science student driven by a love for data, technology, and innovation. Skilled in Python and
            Machine Learning, with hands-on experience building AI-integrated tools and data-driven applications. I am
            familiar with backend systems, API integrations, and data pipelines, and I&apos;m eager to contribute to
            real-world data science projects in a dynamic tech environment.
          </p>
          <div className="rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
            <h3 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">Education</h3>
            <div className="space-y-4">
              {EDUCATION.map((item) => (
                <Fragment key={item.school}>
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold uppercase tracking-widest text-sky-500">{item.year}</span>
                    <p className="text-base font-semibold text-slate-900 dark:text-white">{item.program}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-300">{item.school} · {item.cgpa}</p>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/70">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">Daily Focus</h3>
            <DigitalClock label="Local Time" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            I balance my learning between hands-on experimentation and reading research on responsible AI systems.
          </p>
          <div className="space-y-4">
            {SKILLS.map((skill) => (
              <ProgressBar key={skill.label} value={skill.value} label={skill.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


