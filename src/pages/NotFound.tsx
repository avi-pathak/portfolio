import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { pageTransition } from '../components/motion'

export default function NotFound() {
  return (
    <motion.div
      {...pageTransition}
      className="mx-auto grid min-h-[60vh] max-w-3xl place-items-center px-6"
    >
      <div className="w-full panel p-6">
        <p className="text-sm text-slate-400">
          <span className="text-green">avinash@dev</span>
          <span className="text-dim">:~$</span> cat {location.pathname}
        </p>
        <p className="mt-3 text-magenta">bash: {location.pathname}: No such file or directory</p>
        <p className="mt-1 text-6xl font-extrabold text-slate-100">404</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded border border-green px-4 py-2 text-sm font-semibold text-green transition hover:bg-green/10"
        >
          $ cd ~
        </Link>
      </div>
    </motion.div>
  )
}
