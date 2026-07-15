import { motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

export function Window({
  title,
  children,
  className = '',
  accent = '#4ade80',
}: {
  title: string
  children: ReactNode
  className?: string
  accent?: string
}) {
  return (
    <div className={`panel overflow-hidden ${className}`}>
      <div className="panel-titlebar">
        <span className="dot" style={{ background: '#ff5f56' }} />
        <span className="dot" style={{ background: '#ffbd2e' }} />
        <span className="dot" style={{ background: '#27c93f' }} />
        <span className="ml-2 truncate text-xs text-dim" style={{ color: `${accent}bb` }}>
          {title}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  )
}

export function Prompt({
  path = '~',
  cmd,
  className = '',
}: {
  path?: string
  cmd: ReactNode
  className?: string
}) {
  return (
    <div className={`flex flex-wrap items-center gap-2 text-sm ${className}`}>
      <span className="text-green">avinash@dev</span>
      <span className="text-dim">:</span>
      <span className="text-cyan">{path}</span>
      <span className="text-dim">$</span>
      <span className="text-slate-200">{cmd}</span>
    </div>
  )
}

export function SectionHeader({ index, path, title }: { index: string; path: string; title: string }) {
  return (
    <div className="mb-8">
      <Prompt path={path} cmd={<TypeOnView text={title} />} />
      <div className="mt-3 flex items-center gap-3">
        <span className="text-dim text-xs">{index}</span>
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  )
}

export function TypeOnView({ text, speed = 26 }: { text: string; speed?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let i = 0
    const id = setInterval(() => {
      i++
      setN(i)
      if (i >= text.length) clearInterval(id)
    }, speed)
    return () => clearInterval(id)
  }, [inView, text, speed])

  return (
    <span ref={ref} className={n < text.length && inView ? 'caret' : ''}>
      {text.slice(0, inView ? n : 0)}
    </span>
  )
}

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}
