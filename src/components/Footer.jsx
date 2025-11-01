export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70 py-10 dark:border-slate-800 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-slate-500 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Adithya M. Crafted with React & Tailwind.</p>
        <div className="flex flex-wrap gap-4">
          <a href="mailto:adithya1505.m@gmail.com" className="hover:text-sky-500">
            Email
          </a>
          <a href="https://linkedin.com/in/adithyam012" target="_blank" rel="noreferrer" className="hover:text-sky-500">
            LinkedIn
          </a>
          <a href="https://github.com/adithya-m-12" target="_blank" rel="noreferrer" className="hover:text-sky-500">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}


