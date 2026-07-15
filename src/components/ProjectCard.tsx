import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Project } from '../data'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="group relative flex h-full flex-col rounded-lg border border-line bg-surface/70 p-5 transition hover:-translate-y-1 hover:border-green"
        style={{ boxShadow: '0 0 0 1px rgba(0,0,0,0.3)' }}
      >
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="text-dim">
            [<span style={{ color: project.accent }}>{num}</span>]
          </span>
          {project.status && (
            <span style={{ color: project.accent }}>● {project.status}</span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-100 transition group-hover:text-green">
          <span className="text-dim">~/</span>
          {project.name}
        </h3>
        <p className="mt-1 text-xs font-medium" style={{ color: project.accent }}>
          {project.tagline}
        </p>
        <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">{project.blurb}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} className="rounded border border-white/8 px-1.5 py-0.5 text-[10px] text-dim">
              {t}
            </span>
          ))}
        </div>

        <span className="mt-4 inline-flex items-center gap-1 text-xs text-green">
          cat README.md
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </Link>
    </motion.div>
  )
}
