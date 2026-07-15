import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { SKILL_GROUPS, SKILL_LEVELS } from '../data'

function Bar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  return (
    <div ref={ref} className="text-xs">
      <div className="mb-1 flex items-center justify-between gap-2">
        <span className="truncate text-slate-300">{name}</span>
        <span className="shrink-0 font-mono text-green">{level}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-green to-cyan"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <div className="space-y-10">
      {/* Proficiency bars */}
      <div className="panel p-5 sm:p-6">
        <p className="mb-4 text-xs text-cyan">
          <span className="text-dim">$</span> ./skill --proficiency --all
        </p>
        <div className="grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
          {SKILL_LEVELS.map((s, i) => (
            <Bar key={s.name} name={s.name} level={s.level} delay={(i % 6) * 0.05} />
          ))}
        </div>
      </div>

      {/* Category chips */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, gi) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: (gi % 3) * 0.06 }}
            className="panel flex flex-col p-4"
          >
            <p className="mb-1 truncate text-xs text-cyan">
              <span className="text-dim">$</span> ls ./{group.cmd}
            </p>
            <p className="mb-3 text-[11px] text-dim">{group.label}</p>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="rounded border border-line px-2 py-0.5 text-[11px] text-slate-300 transition hover:border-green hover:text-green"
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
