import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Suspense, lazy } from 'react'
import { getProject, PROJECTS } from '../data'
import { pageTransition } from '../components/motion'
import { Window, Prompt } from '../components/Terminal'
import NotFound from './NotFound'

const ApgridDemo = lazy(() => import('../components/ApgridDemo'))

function LiveDemo({
  url,
  accent,
  title,
  poster,
}: {
  url: string
  accent: string
  title: string
  poster: string
}) {
  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-line bg-surface/70">
        <img src={poster} alt={title} className="h-[560px] w-full object-contain bg-black" />
      </div>
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold"
        style={{ color: accent }}
      >
        open live site ↗ <span className="text-dim">{url.replace('https://', '')}</span>
      </a>
    </div>
  )
}

function RepoDemo({ url, accent }: { url: string; accent: string }) {
  return (
    <div className="grid place-items-center rounded-lg border border-line bg-surface/70 px-6 py-12 text-center">
      <div>
        <p className="text-sm text-slate-400">
          <span className="text-green">$</span> git clone {url.replace('https://', '')}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded border px-4 py-2 text-sm font-semibold"
          style={{ borderColor: accent, color: accent }}
        >
          open on github ↗
        </a>
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug ?? '')
  if (!project) return <NotFound />

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(idx + 1) % PROJECTS.length]

  return (
    <motion.div {...pageTransition} className="mx-auto max-w-5xl px-6 pt-20 pb-24 sm:pt-28">
      <Link to="/projects" className="text-xs text-slate-400 transition hover:text-green">
        <span className="text-dim">$</span> cd ../projects
      </Link>

      <div className="mt-6">
        <Prompt path={`~/projects/${project.slug}`} cmd={<span className="text-amber">cat README.md</span>} />
        <div className="mt-4 flex items-center gap-3">
          <h1 className="text-3xl font-extrabold text-slate-100 sm:text-4xl">
            <span className="text-dim">~/</span>
            {project.name}
          </h1>
          {project.status && (
            <span className="text-xs" style={{ color: project.accent }}>
              ● {project.status}
            </span>
          )}
        </div>
        <p className="mt-2 max-w-2xl text-base font-medium" style={{ color: project.accent }}>
          {project.tagline}
        </p>

        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="rounded border border-line px-4 py-2 font-semibold text-slate-200 transition hover:border-green hover:text-green"
          >
            source ↗
          </a>
          {project.npm && (
            <a
              href={project.npm}
              target="_blank"
              rel="noreferrer"
              className="rounded border border-line px-4 py-2 font-semibold text-slate-200 transition hover:border-magenta hover:text-magenta"
            >
              npm ↗
            </a>
          )}
        </div>
      </div>

      {/* Demo */}
      <section className="mt-10">
        <p className="mb-3 text-xs text-cyan">
          <span className="text-dim">$</span> ./run-demo{' '}
          {project.demoKind === 'apgrid' && <span className="text-dim">--rows 1000000</span>}
        </p>
        {project.demoKind === 'apgrid' ? (
          <Window title="@avi-pathak/apgrid — live in your browser" accent="#22d3ee">
            <Suspense fallback={<div className="grid h-[460px] place-items-center text-dim">booting grid…</div>}>
              <ApgridDemo />
            </Suspense>
          </Window>
        ) : project.demoKind === 'external' && project.liveUrl ? (
          <Window title={`${project.name} — live`} accent={project.accent}>
            <LiveDemo
              url={project.liveUrl}
              accent={project.accent}
              title={`${project.name} live demo`}
              poster={project.poster ?? '/demo.gif'}
            />
          </Window>
        ) : (
          <RepoDemo url={project.demoUrl ?? project.href} accent={project.accent} />
        )}
      </section>

      {/* Body */}
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="mb-3 text-xs text-green"># overview</p>
          <div className="space-y-3 text-sm leading-relaxed text-slate-400">
            {project.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <p className="mb-3 mt-8 text-xs text-green"># highlights</p>
          <ul className="space-y-2">
            {project.highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-2 text-sm text-slate-300"
              >
                <span style={{ color: project.accent }}>▹</span>
                <span>{h}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <aside>
          <div className="sticky top-24 panel p-5">
            <p className="mb-3 text-xs text-cyan"># stack.json</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded border border-white/8 px-2 py-1 text-[11px] text-slate-300">
                  {t}
                </span>
              ))}
            </div>
            {project.npm && (
              <div className="mt-4 rounded bg-black/50 p-3 text-xs">
                <span className="text-green">$</span> <span className="text-slate-300">npm i @avi-pathak/apgrid</span>
              </div>
            )}
          </div>
        </aside>
      </div>

      <div className="mt-16 border-t border-line pt-6">
        <p className="text-xs text-dim">$ next</p>
        <Link
          to={`/projects/${next.slug}`}
          className="group mt-2 inline-flex items-center gap-3 text-2xl font-extrabold text-slate-100 transition hover:text-green"
        >
          ~/{next.name}
          <span className="transition-transform group-hover:translate-x-2">→</span>
        </Link>
      </div>
    </motion.div>
  )
}
