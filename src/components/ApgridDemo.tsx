import { useEffect, useRef, useState } from 'react'
import { useTheme } from '../theme/ThemeContext'
// Real npm package — imported directly (0.1.5+ ships a clean ESM build with types).
import { Grid } from '@avi-pathak/apgrid'
import type { GridOptions } from '@avi-pathak/apgrid'
// Both theme stylesheets, loaded as URLs; we activate exactly one at a time,
// because both scope their rules under `.apg` and would otherwise conflict.
import darkCssUrl from '@avi-pathak/apgrid/styles-dark.css?url'
import lightCssUrl from '@avi-pathak/apgrid/styles-light.css?url'

type Row = {
  id: number
  name: string
  dept: string
  city: string
  salary: number
  rating: number
  active: boolean
}

const FIRST = ['Ava', 'Liam', 'Noah', 'Mia', 'Zoe', 'Kai', 'Ivy', 'Leo', 'Ada', 'Max', 'Ela', 'Ravi']
const LAST = ['Sharma', 'Patel', 'Khan', 'Nguyen', 'Silva', 'Cohen', 'Okafor', 'Rossi', 'Kim', 'Diaz']
const DEPT = ['Storage', 'Compute', 'Networking', 'Identity', 'Data', 'AI', 'Security']
const CITY = ['Pune', 'Seattle', 'Dublin', 'Tokyo', 'Berlin', 'Austin', 'Toronto']

function makeRows(n: number): Row[] {
  const rows = new Array<Row>(n)
  for (let i = 0; i < n; i++) {
    // deterministic pseudo-random from index (no Math.random needed)
    const a = (i * 2654435761) >>> 0
    rows[i] = {
      id: i + 1,
      name: `${FIRST[a % FIRST.length]} ${LAST[(a >> 4) % LAST.length]}`,
      dept: DEPT[(a >> 8) % DEPT.length],
      city: CITY[(a >> 12) % CITY.length],
      salary: 60000 + ((a >> 5) % 90000),
      rating: Number(((a % 50) / 10).toFixed(1)),
      active: (a & 1) === 0,
    }
  }
  return rows
}

const money = (v: unknown) => '$' + Number(v).toLocaleString()

export default function ApgridDemo() {
  const hostRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<Grid | null>(null)
  const [count, setCount] = useState(100000)
  const [grouping, setGrouping] = useState(true)
  const [filtering, setFiltering] = useState(true)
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
    let grid: Grid | null = null
    try {
      const options: GridOptions<Row> = {
        itemsSource: makeRows(count),
        selectionMode: 'CellRange',
        allowClipboard: true,
        // Filtering: per-column filter dialogs in every header.
        allowFiltering: filtering,
        // Grouping: drag-to-group bar; also seeded with a Department grouping.
        groupPanel: grouping
          ? { placeholder: 'Drag a column header here to group by it' }
          : false,
        columns: [
          { binding: 'id', header: 'ID', width: 70, dataType: 'Number' },
          { binding: 'name', header: 'Name', width: 150 },
          {
            binding: 'dept',
            header: 'Department',
            width: 140,
            // Custom cell: colored badge per department. Group-header/aggregate
            // rows pass no value — render nothing there instead of "undefined".
            cellTemplate: ({ value }) =>
              value == null ? '' : `<span class="apgrid-badge">${String(value)}</span>`,
          },
          { binding: 'city', header: 'City', width: 120 },
          {
            binding: 'salary',
            header: 'Salary',
            width: 130,
            align: 'right',
            dataType: 'Number',
            editable: true,
            valueFormatter: money,
            // Aggregate shown on group-header rows.
            aggregate: 'sum',
            // Conditional style: highlight high earners.
            cellStyle: ({ value }) =>
              Number(value) > 120000 ? { color: '#22c55e', fontWeight: '600' } : null,
          },
          {
            binding: 'rating',
            header: 'Rating',
            width: 130,
            align: 'left',
            dataType: 'Number',
            aggregate: 'avg',
            // Custom cell: star bar rendered from the numeric rating.
            cellTemplate: ({ value }) => {
              if (value == null) return ''
              const n = Math.max(0, Math.min(5, Math.round(Number(value))))
              return `<span class="apgrid-stars">${'★'.repeat(n)}<span class="apgrid-stars-dim">${'★'.repeat(5 - n)}</span></span>`
            },
          },
          {
            binding: 'active',
            header: 'Active',
            width: 100,
            dataType: 'Boolean',
            align: 'center',
            // Custom cell: status pill.
            cellTemplate: ({ value }) =>
              value
                ? `<span class="apgrid-pill apgrid-pill-on">● active</span>`
                : `<span class="apgrid-pill apgrid-pill-off">○ idle</span>`,
          },
        ],
      }
      grid = new Grid(hostRef.current, options as unknown as GridOptions)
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
  }, [count, grouping, filtering])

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
        <span className="ml-3 text-dim">--features</span>
        <button
          onClick={() => setGrouping((g) => !g)}
          className={`rounded px-3 py-1 font-mono text-xs transition ${
            grouping ? 'bg-cyan/20 text-cyan' : 'border border-line text-slate-400 hover:text-cyan'
          }`}
        >
          grouping
        </button>
        <button
          onClick={() => setFiltering((f) => !f)}
          className={`rounded px-3 py-1 font-mono text-xs transition ${
            filtering
              ? 'bg-magenta/20 text-magenta'
              : 'border border-line text-slate-400 hover:text-magenta'
          }`}
        >
          filtering
        </button>
        <span className="ml-auto font-mono text-xs text-dim">live @avi-pathak/apgrid</span>
      </div>
      <div ref={hostRef} className="apgrid-host overflow-hidden rounded border border-line" />
      <p className="mt-2 text-xs text-dim">
        # drag a column header into the bar to group · click the ⏷ in a header to filter · custom
        badge/star/pill cells · recycled-DOM virtualization to 1M rows
      </p>
    </div>
  )
}
