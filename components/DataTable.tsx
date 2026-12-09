'use client'

import { useMemo, useState } from 'react'

type Status = 'Pending' | 'Verified' | 'Overdue'
type Row = { id: string; org: string; kind: string; sla: number; status: Status }

const DATA: Row[] = [
  { id: 'VR-2041', org: 'Northline Bank', kind: 'Employment', sla: 4, status: 'Pending' },
  { id: 'VR-2038', org: 'Coastal Insure', kind: 'Identity', sla: -2, status: 'Overdue' },
  { id: 'VR-2033', org: 'Savanna Telecom', kind: 'Education', sla: 26, status: 'Verified' },
  { id: 'VR-2029', org: 'Harbour Credit', kind: 'Employment', sla: 11, status: 'Pending' },
  { id: 'VR-2024', org: 'Volta Logistics', kind: 'Identity', sla: 30, status: 'Verified' },
  { id: 'VR-2019', org: 'Kente Capital', kind: 'Employment', sla: -6, status: 'Overdue' },
  { id: 'VR-2015', org: 'Ridge Health', kind: 'Education', sla: 18, status: 'Pending' },
]

type Key = 'id' | 'org' | 'sla'
const COLS: { key: Key | 'kind' | 'status'; label: string; sortable: boolean; num?: boolean }[] = [
  { key: 'id', label: 'Request', sortable: true },
  { key: 'org', label: 'Organisation', sortable: true },
  { key: 'kind', label: 'Type', sortable: false },
  { key: 'sla', label: 'SLA (hours)', sortable: true, num: true },
  { key: 'status', label: 'Status', sortable: false },
]
const FILTERS = ['All', 'Pending', 'Verified', 'Overdue'] as const

const badge: Record<Status, { cls: string; icon: string }> = {
  Pending: { cls: 'bg-amber-100 text-amber-800', icon: '◔' },
  Verified: { cls: 'bg-emerald-100 text-emerald-800', icon: '✓' },
  Overdue: { cls: 'bg-rose-100 text-rose-800', icon: '!' },
}

export function DataTable() {
  const [sort, setSort] = useState<{ key: Key; dir: 'ascending' | 'descending' }>({ key: 'sla', dir: 'ascending' })
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All')

  const rows = useMemo(() => {
    const list = DATA.filter((r) => filter === 'All' || r.status === filter)
    const m = sort.dir === 'ascending' ? 1 : -1
    return [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? m : a[sort.key] < b[sort.key] ? -m : 0))
  }, [sort, filter])

  const sortLabel = COLS.find((c) => c.key === sort.key)!.label
  const announce = `Showing ${rows.length} ${rows.length === 1 ? 'request' : 'requests'}${
    filter === 'All' ? '' : ` with status ${filter}`
  }, sorted by ${sortLabel}, ${sort.dir}.`

  return (
    <div className="overflow-hidden bg-white shadow-[0_24px_60px_-24px_rgba(24,24,27,.28)]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <h3 id="tbl-title" className="text-sm font-semibold">
          Verification queue
        </h3>
        <div role="group" aria-label="Filter by status" className="flex gap-1 bg-mist p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs font-semibold transition ${
                filter === f ? 'bg-zinc-950 text-white' : 'text-zinc-500 hover:text-zinc-950'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table aria-labelledby="tbl-title" className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="bg-mist text-zinc-500">
              {COLS.map((c) => {
                const active = c.sortable && sort.key === c.key
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={active ? sort.dir : c.sortable ? 'none' : undefined}
                    className={`whitespace-nowrap px-5 py-3 text-xs font-medium ${c.num ? 'text-right' : ''}`}
                  >
                    {c.sortable ? (
                      <button
                        type="button"
                        onClick={() =>
                          setSort((s) => ({
                            key: c.key as Key,
                            dir: s.key === c.key && s.dir === 'ascending' ? 'descending' : 'ascending',
                          }))
                        }
                        className={`inline-flex items-center gap-1 transition hover:text-zinc-950 ${active ? 'text-zinc-950' : ''}`}
                      >
                        {c.label}
                        <span aria-hidden className={`text-[10px] ${active ? 'text-accent' : 'opacity-40'}`}>
                          {active ? (sort.dir === 'ascending' ? '▲' : '▼') : '↕'}
                        </span>
                      </button>
                    ) : (
                      c.label
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="transition even:bg-zinc-50/70 hover:bg-accent/[0.05]">
                <td className="px-5 py-3 font-mono text-xs text-zinc-500">{r.id}</td>
                <td className="whitespace-nowrap px-5 py-3 font-medium">{r.org}</td>
                <td className="px-5 py-3 text-zinc-600">{r.kind}</td>
                <td className={`px-5 py-3 text-right font-mono text-xs tabular-nums ${r.sla < 0 ? 'font-semibold text-rose-700' : 'text-zinc-700'}`}>
                  {r.sla < 0 ? `${Math.abs(r.sla)} over` : r.sla}
                </td>
                <td className="px-5 py-3">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold ${badge[r.status].cls}`}>
                    <span aria-hidden>{badge[r.status].icon}</span>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-zinc-500">
                  No requests with this status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="bg-zinc-950 px-5 py-3 text-xs text-white/60" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}
