import { motion } from 'framer-motion'
import { PROJECTS } from '../data'
import { pageTransition } from '../components/motion'
import { Prompt } from '../components/Terminal'
import ProjectCard from '../components/ProjectCard'

export default function ProjectsPage() {
  return (
    <motion.div {...pageTransition} className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28">
      <Prompt path="~/projects" cmd={<span className="text-amber">ls -al /projects/</span>} />
      <h1 className="mt-4 text-3xl font-extrabold text-slate-100 sm:text-4xl">
        <span className="text-dim">~/</span>projects
      </h1>
      <p className="mt-3 max-w-2xl text-sm text-slate-400">
        <span className="text-green"># </span>
        Open-source tools I've built — each with its own page. apgrid ships a real live demo.
      </p>
      <p className="mt-1 text-xs text-dim">total {PROJECTS.length} · drwxr-xr-x avinash staff</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </motion.div>
  )
}
