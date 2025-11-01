import { useEffect, useMemo, useRef, useState } from 'react'

const PROJECT_DATA = [
  {
    id: 'smart-task-manager',
    title: 'Smart Task Manager',
    description:
      'An intelligent task management web app with an AI-powered quick-add assistant powered by LLaMA-3.1.',
    tech: ['React', 'TypeScript', 'LLaMA 3.1', 'Supabase'],
    github: 'https://github.com/adithya-m-12/Smart_Task_Manager',
    status: 'live',
  },
  {
    id: 'console-expense-tracker',
    title: 'Console Based Expense Tracker',
    description:
      'A natural language aware CLI that parses expenses and persists structured data to MongoDB.',
    tech: ['Python', 'MongoDB', 'NLP'],
    github: 'https://github.com/adithya-m-12/Console_Based_Expense_Tracker',
    status: 'stable',
  },
  {
    id: 'parkinsons-detection',
    title: "Parkinson's Disease Prediction",
    description:
      'Classical ML workflow using vocal biomarkers to detect Parkinson’s with 97.83% accuracy via AdaBoost.',
    tech: ['Python', 'AdaBoost', 'Pandas'],
    github: 'https://github.com/adithya-m-12/Parkinson-s-Disease-Detection',
    status: 'research',
  },
  {
    id: 'bone-fracture-detection',
    title: 'Bone Fracture Detection (Research Paper)',
    description:
      'Deep learning pipeline leveraging MobileNetV2 to classify fracture patterns in X-ray imagery.',
    tech: ['TensorFlow', 'MobileNetV2', 'Computer Vision'],
    github: 'https://github.com/adithya-m-12/bone-fracture-detection-using-mobilenetv2',
    status: 'research',
  },
]

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const fetchTimer = useRef(null)
  const progressTimer = useRef(null)

  useEffect(() => {
    // Simulate async fetch + progress updates
    fetchTimer.current = setTimeout(() => {
      setProjects(PROJECT_DATA)
      setLoading(false)
      setProgress(100)
      if (progressTimer.current) {
        clearInterval(progressTimer.current)
      }
    }, 1400)

    progressTimer.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev
        return prev + 10
      })
    }, 180)

    return () => {
      clearTimeout(fetchTimer.current)
      clearInterval(progressTimer.current)
    }
  }, [])

  const featuredProjects = useMemo(() => projects.slice(0, 4), [projects])
  const tags = useMemo(() => {
    if (!projects.length) return []
    return Array.from(new Set(projects.flatMap((project) => project.tech)))
  }, [projects])

  return {
    projects,
    featuredProjects,
    tags,
    loading,
    progress,
  }
}


