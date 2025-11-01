export function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex flex-col items-center gap-2 text-slate-600 dark:text-slate-300">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-transparent dark:border-slate-600" />
      <span className="text-sm font-medium uppercase tracking-widest">{label}</span>
    </div>
  )
}


