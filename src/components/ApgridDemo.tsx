import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../theme/ThemeContext'
// The published ESM/CJS builds throw on a broken SCSS import stub. We vendor a
// patched copy (see scripts/patch-apgrid.mjs) that neutralizes only that line.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - patched bundle has no types
import * as apNs from '../vendor/apgrid/apgrid.mjs'
// Load both theme stylesheets as URLs; we activate exactly one at a time,
// because both scope their rules under `.apg` and would otherwise conflict.
import darkCssUrl from '../vendor/apgrid/apgrid-dark.css?url'
import lightCssUrl from '../vendor/apgrid/apgrid-light.css?url'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ap: any = apNs
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Grid: any = ap.Grid ?? ap.ApGrid ?? ap.default?.Grid

const FIRST = ['Ava', 'Liam', 'Noah', 'Mia', 'Zoe', 'Kai', 'Ivy', 'Leo', 'Ada', 'Max', 'Ela', 'Ravi']
const LAST = ['Sharma', 'Patel', 'Khan', 'Nguyen', 'Silva', 'Cohen', 'Okafor', 'Rossi', 'Kim', 'Diaz']
const DEPT = ['Storage', 'Compute', 'Networking', 'Identity', 'Data', 'AI', 'Security']
const CITY = ['Pune', 'Seattle', 'Dublin', 'Tokyo', 'Berlin', 'Austin', 'Toronto']

function makeRows(n: number) {
  const rows = new Array(n)
  for (let i = 0; i < n; i++) {
    // deterministic pseudo-random from index (no Math.random needed)
    const a = (i * 2654435761) >>> 0
    rows[i] = {
      id: i + 1,
      name: `${FIRST[a % FIRST.length]} ${LAST[(a >> 4) % LAST.length]}`,
      dept: DEPT[(a >> 8) % DEPT.length],
      city: CITY[(a >> 12) % CITY.length],
      salary: 60000 + ((a >> 5) % 90000),
      rating: ((a % 50) / 10).toFixed(1),
      active: (a & 1) === 0,
    }
  }
  return rows
}

export default function ApgridDemo() {
  const hostRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gridRef = useRef<any>(null)
  const [count, setCount] = useState(100000)
  const { theme } = useTheme()

  // Swap the active apgrid stylesheet to match the site theme.
  useEffect(() => {
    const id = 'apgrid-theme-css'
    let link = document.getElementById(id) as HTMLLinkElement | null
    if (!link) {
      link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      document.head.appendChild(link)
    }
    link.href = theme === 'light' ? lightCssUrl : darkCssUrl
  }, [theme])

  useEffect(() => {
    if (!hostRef.current) return
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let grid: any = null
    try {
      grid = new Grid(hostRef.current, {
        itemsSource: makeRows(count),
        selectionMode: 'CellRange',
        columns: [
          { binding: 'id', header: 'ID', width: 80, dataType: 'Number' },
          { binding: 'name', header: 'Name', width: 160 },
          { binding: 'dept', header: 'Department', width: 140 },
          { binding: 'city', header: 'City', width: 130 },
          {
            binding: 'salary',
            header: 'Salary',
            width: 130,
            align: 'right',
            dataType: 'Number',
            valueFormatter: (v: unknown) => '$' + Number(v).toLocaleString(),
          },
          { binding: 'rating', header: 'Rating', width: 100, align: 'right' },
          { binding: 'active', header: 'Active', width: 90, dataType: 'Boolean' },
        ],
      })
      gridRef.current = grid
    } catch (e) {
      // if API shape differs, fail gracefully — the page still renders
      console.error('apgrid demo init failed', e)
    }
    return () => {
      try {
        grid?.dispose?.()
      } catch {
        /* noop */
      }
      if (hostRef.current) hostRef.current.innerHTML = ''
    }
  }, [count, theme])

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-dim">$ rows --count</span>
        {[10000, 100000, 1000000].map((n) => (
          <button
            key={n}
            onClick={() => setCount(n)}
            className={`rounded px-3 py-1 font-mono text-xs transition ${
              count === n
                ? 'bg-green/20 text-green'
                : 'border border-line text-slate-400 hover:text-green'
            }`}
          >
            {n.toLocaleString()}
          </button>
        ))}
        <span className="ml-auto font-mono text-xs text-dim">live @avi-pathak/apgrid</span>
      </div>
      <div ref={hostRef} className="apgrid-host overflow-hidden rounded border border-line" />
      <p className="mt-2 text-xs text-dim">
        # real npm package running in your browser — scroll to see recycled-DOM virtualization
      </p>
    </div>
  )
}
