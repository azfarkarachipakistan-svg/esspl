import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  ClipboardList,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  Shield,
  Filter,
  Calendar
} from 'lucide-react'

export default function AdminAudit() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('all')

  const loadLogs = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/audit')
      setLogs(data.logs || [])
    } catch (err) {
      // silent
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadLogs()
  }, [])

  const actions = ['all', ...Array.from(new Set(logs.map(l => l.action)))]

  const filtered = logs.filter(l => {
    const matchesAction = actionFilter === 'all' || l.action === actionFilter
    const matchesSearch =
      (l.username || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.action || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.details || '').toLowerCase().includes(search.toLowerCase()) ||
      (l.entity_type || '').toLowerCase().includes(search.toLowerCase())
    return matchesAction && matchesSearch
  })

  const getActionBadge = (action) => {
    if (action.startsWith('CREATE')) return 'bg-emerald-50 text-emerald-700 border-emerald-200'
    if (action.startsWith('UPDATE')) return 'bg-blue-50 text-blue-700 border-blue-200'
    if (action.startsWith('DELETE')) return 'bg-rose-50 text-rose-700 border-rose-200'
    return 'bg-purple-50 text-purple-700 border-purple-200'
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16 font-sans">
      {/* Header Banner */}
      <div className="p-6 md:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            System Audit Trail
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Complete activity journal tracking operator logins, content edits, and system changes.
          </p>
        </div>

        <button
          onClick={loadLogs}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors shrink-0"
        >
          Refresh Logs
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        <div className="bg-white p-3 rounded-xl border border-slate-200/90 shadow-sm flex items-center gap-2 flex-1 w-full">
          <Search size={16} className="text-slate-400 ml-2 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search audit trail by operator, action code, or modified entity..."
            className="w-full bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full md:w-auto py-1">
          {actions.slice(0, 6).map(a => (
            <button
              key={a}
              onClick={() => setActionFilter(a)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                actionFilter === a
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {a.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Table / Stream */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          Loading audit events...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200/90 shadow-sm">
          No audit records found matching your filter criteria.
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden divide-y divide-slate-100">
          {filtered.map((log) => (
            <div
              key={log.id}
              className="p-4 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-start md:items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 font-bold flex items-center justify-center shrink-0 text-xs border border-blue-200">
                  <User size={14} />
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 font-mono text-xs">
                      {log.username}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10.5px] font-mono font-semibold border ${getActionBadge(log.action)}`}>
                      {log.action}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                      {log.entity_type} {log.entity_id ? `(#${log.entity_id})` : ''}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs mt-1">
                    {log.details}
                  </p>
                </div>
              </div>

              <div className="text-right text-[11px] font-mono text-slate-400 shrink-0 self-end md:self-center flex items-center gap-1.5">
                <Clock size={12} />
                <span>{new Date(log.created_at).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
