import { PROFILE } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 text-xs sm:flex-row">
        <p className="text-dim">
          <span className="text-green">$</span> echo "built by {PROFILE.name} · React · Node · Docker"
        </p>
        <div className="flex gap-5">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link-underline text-slate-400 hover:text-green">github</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link-underline text-slate-400 hover:text-green">linkedin</a>
          <a href={`mailto:${PROFILE.email}`} className="link-underline text-slate-400 hover:text-green">email</a>
        </div>
      </div>
    </footer>
  )
}
