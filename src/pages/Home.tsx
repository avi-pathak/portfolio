import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { PROFILE, EXPERIENCE, PROJECTS } from '../data'
import { pageTransition } from '../components/motion'
import { Window, Prompt, SectionHeader, TypeOnView, Reveal } from '../components/Terminal'
import Skills from '../components/Skills'
import AskMe from '../components/AskMe'
import ProjectCard from '../components/ProjectCard'

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-14 sm:pt-24">
      <div className="grid items-stretch gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: intro */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green" />
            </span>
            <span className="text-green">{PROFILE.status}</span>
          </motion.div>

          <Window title="avinash@dev: ~/portfolio">
            <div className="space-y-1.5 text-sm">
              <Prompt cmd={<span className="text-amber">whoami</span>} />
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="py-1 text-3xl font-extrabold text-slate-100 sm:text-5xl"
              >
                {PROFILE.name}
              </motion.h1>
              <p className="text-cyan">
                <TypeOnView text={PROFILE.roles.join('  //  ')} speed={22} />
              </p>

              <div className="pt-3">
                <Prompt cmd={<span className="text-amber">cat about.txt</span>} />
                <p className="mt-2 leading-relaxed text-slate-400">{PROFILE.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-3 pt-5">
                <Link
                  to="/projects"
                  className="rounded border border-green px-4 py-2 text-sm font-semibold text-green transition hover:bg-green/10"
                >
                  ./view-projects
                </Link>
                <Link
                  to="/contact"
                  className="rounded border border-line px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan hover:text-cyan"
                >
                  ./contact-me
                </Link>
                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded border border-line px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-amber hover:text-amber"
                >
                  cat resume.pdf
                </a>
              </div>
            </div>
          </Window>
        </div>

        {/* Right: chatbot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="min-h-[440px]"
        >
          <AskMe className="h-full" />
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <motion.div {...pageTransition}>
      <Hero />

      {/* About */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <SectionHeader index="// 01" path="~/about" title="cat about.md" />
        <div className="grid items-center gap-8 sm:grid-cols-[auto_1fr]">
          <Reveal>
            <div className="relative mx-auto w-fit">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-green via-cyan to-magenta opacity-40 blur" />
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                loading="lazy"
                width={168}
                height={168}
                className="relative h-40 w-40 rounded-2xl border border-line object-cover sm:h-44 sm:w-44"
              />
              <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full border border-line bg-bg/80 px-2 py-0.5 text-[10px] text-green backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-green" /> online
              </span>
            </div>
          </Reveal>
          <div className="space-y-3 text-sm leading-relaxed text-slate-400">
            <p className="text-cyan">
              <span className="text-dim">$</span> whoami --verbose
            </p>
            {PROFILE.bio.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <p>
                  <span className="text-green"># </span>
                  {p}
                </p>
              </Reveal>
            ))}
            <div className="flex flex-wrap gap-4 pt-2 text-xs">
              <span className="text-dim">📍 {PROFILE.location}</span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline text-slate-300 hover:text-green">
                → github/avi-pathak
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline text-slate-300 hover:text-green">
                → linkedin
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <SectionHeader index="// 02" path="~/skills" title="ls -al ./skills" />
        <Skills />
      </section>

      {/* Experience */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <SectionHeader index="// 03" path="~/experience" title="git log --oneline --career" />
        <div className="relative border-l border-line pl-7">
          {EXPERIENCE.map((e, i) => (
            <motion.div
              key={e.company}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span className="absolute -left-[35px] top-1.5 grid h-4 w-4 place-items-center rounded-full border border-green bg-bg text-[8px] text-green">
                ●
              </span>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-slate-100">
                  {e.role} <span className="text-green">@ {e.company}</span>
                </h3>
                <span className="text-xs text-dim">{e.period}</span>
              </div>
              <p className="mt-1 text-xs text-cyan">{e.summary}</p>
              <ul className="mt-3 space-y-1.5">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2 text-xs text-slate-400">
                    <span className="text-green">▹</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {e.tech.map((t) => (
                  <span key={t} className="rounded border border-white/8 px-1.5 py-0.5 text-[10px] text-dim">
                    {t}
                  </span>
                ))}
              </div>
              {e.links && (
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {e.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="link-underline text-cyan"
                    >
                      → {l.label}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-5xl px-6 py-14">
        <div className="mb-8 flex items-end justify-between">
          <SectionHeader index="// 04" path="~/projects" title="ls -al ./projects" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/projects" className="text-sm text-green link-underline">
            $ cd ./projects &amp;&amp; ls --all →
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-5xl px-6 py-16">
        <Reveal>
          <Window title="~/contact — get in touch" accent="#f472b6">
            <Prompt cmd={<span className="text-amber">./say-hello</span>} />
            <h2 className="mt-3 text-2xl font-extrabold text-slate-100 sm:text-3xl">
              Let's build something.
            </h2>
            <p className="mt-2 max-w-lg text-sm text-slate-400">
              {PROFILE.status}. Drop a message and it lands straight in my inbox.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded border border-magenta px-4 py-2 text-sm font-semibold text-magenta transition hover:bg-magenta/10"
              >
                ./contact-me
              </Link>
              <a
                href={`mailto:${PROFILE.email}`}
                className="rounded border border-line px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan hover:text-cyan"
              >
                {PROFILE.email}
              </a>
            </div>
          </Window>
        </Reveal>
      </section>
    </motion.div>
  )
}
