import { lazy, Suspense, useCallback } from 'react'
import { Navbar } from './components/Navbar.jsx'
import { Hero } from './components/Hero.jsx'
import { AboutSection } from './pages/About.jsx'
import { Footer } from './components/Footer.jsx'
import { Drawer } from './components/ui/Drawer.jsx'
import { Spinner } from './components/ui/Spinner.jsx'
import { useTheme } from './context/ThemeContext.jsx'
import { BackToTop } from './components/BackToTop.jsx'

const ProjectsSection = lazy(() =>
  import('./pages/Projects.jsx').then((module) => ({ default: module.ProjectsSection })),
)

const ContactSection = lazy(() =>
  import('./pages/Contact.jsx').then((module) => ({ default: module.ContactSection })),
)

function App() {
  const { drawerOpen, closeDrawer } = useTheme()

  const handleNavigate = useCallback(
    (sectionId) => {
      const node = document.getElementById(sectionId)
      if (node) {
        node.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      closeDrawer()
    },
    [closeDrawer],
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-16 pb-20">
        <Navbar onNavigate={handleNavigate} />
        <main className="flex flex-col gap-12">
          <Hero onNavigate={handleNavigate} />
          <AboutSection />
          <Suspense
            fallback={
              <div className="flex justify-center py-20">
                <Spinner label="Loading sections" />
              </div>
            }
          >
            <ProjectsSection />
            <ContactSection />
          </Suspense>
        </main>
        <Footer />
      </div>
      <Drawer open={drawerOpen} onClose={closeDrawer} title="Navigate" anchor="right">
        <div className="flex flex-col gap-4">
          {['home', 'about', 'projects', 'contact'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleNavigate(item)}
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold uppercase tracking-widest text-slate-500 transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700 dark:text-slate-200"
            >
              {item}
            </button>
          ))}
        </div>
      </Drawer>
      <BackToTop />
    </div>
  )
}

export default App
