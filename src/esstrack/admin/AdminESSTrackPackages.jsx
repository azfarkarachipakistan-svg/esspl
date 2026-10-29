import { useState, useEffect } from 'react'
import { apiFetch } from './api.js'
import {
  Layers,
  Plus,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  Star,
  DollarSign,
  PackageCheck,
  Check,
  X
} from 'lucide-react'

export default function AdminESSTrackPackages() {
  const [packages, setPackages] = useState([])
  const [addons, setAddons] = useState([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('rental')
  const [editingPkg, setEditingPkg] = useState(null)
  const [editingAddon, setEditingAddon] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadData = async () => {
    try {
      setLoading(true)
      const data = await apiFetch('/esstrack/admin/packages')
      setPackages(data.packages || [])
      setAddons(data.addons || [])
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const savePackage = async (e) => {
    e.preventDefault()
    try {
      if (editingPkg.id) {
        await apiFetch(`/esstrack/admin/packages/${editingPkg.id}`, {
          method: 'PUT',
          body: JSON.stringify(editingPkg)
        })
        showToast('Package updated successfully.')
      } else {
        await apiFetch('/esstrack/admin/packages', {
          method: 'POST',
          body: JSON.stringify(editingPkg)
        })
        showToast('New package created.')
      }
      setEditingPkg(null)
      loadData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const deletePackage = async (id) => {
    if (!window.confirm('Delete this package tier?')) return
    try {
      await apiFetch(`/esstrack/admin/packages/${id}`, { method: 'DELETE' })
      showToast('Package deleted.')
      loadData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const saveAddon = async (e) => {
    e.preventDefault()
    try {
      if (editingAddon.id) {
        await apiFetch(`/esstrack/admin/addons/${editingAddon.id}`, {
          method: 'PUT',
          body: JSON.stringify(editingAddon)
        })
        showToast('Add-on updated.')
      } else {
        await apiFetch('/esstrack/admin/addons', {
          method: 'POST',
          body: JSON.stringify(editingAddon)
        })
        showToast('New add-on added.')
      }
      setEditingAddon(null)
      loadData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const deleteAddon = async (id) => {
    if (!window.confirm('Delete this add-on?')) return
    try {
      await apiFetch(`/esstrack/admin/addons/${id}`, { method: 'DELETE' })
      showToast('Add-on deleted.')
      loadData()
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const filteredPackages = packages.filter(p => p.plan_type === tab)

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-2.5 ${
          toast.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'
        }`}>
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">ESS-Track Packages & Add-ons</h1>
          <p className="text-xs text-slate-500">Configure pricing tiers, breakdown line-items, and telematics hardware options</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEditingPkg({
              plan_type: tab,
              badge: '',
              name: '',
              price: 'PKR 15,000',
              unit: '/Total',
              popular: 0,
              breakdown: [['VTU Unit', 'PKR 0'], ['Installation', 'PKR 2,500'], ['Monitoring', 'PKR 10,000']],
              features: ['24/7 Control Room Surveillance', 'Remote Engine Shutdown'],
              sort_order: filteredPackages.length + 1
            })}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Plus size={15} /> Add {tab === 'rental' ? 'Rental Plan' : 'Device Plan'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          onClick={() => setTab('rental')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-all ${
            tab === 'rental'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Rental Packages (Zero Device Cost)
        </button>
        <button
          onClick={() => setTab('device')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-all ${
            tab === 'device'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          With Device Packages (Ownership)
        </button>
        <button
          onClick={() => setTab('addons')}
          className={`pb-3 px-4 text-xs font-semibold border-b-2 transition-all ${
            tab === 'addons'
              ? 'border-blue-600 text-blue-700'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Optional Add-ons & Sensors
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400">Loading catalog...</div>
      ) : tab === 'addons' ? (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => setEditingAddon({ name: '', price: 'PKR 5,000', description: '', is_active: 1 })}
              className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium flex items-center gap-1.5"
            >
              <Plus size={14} /> New Add-on
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {addons.map((addon) => (
              <div key={addon.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-900 text-sm">{addon.name}</span>
                    <span className="font-bold text-blue-700 text-xs bg-blue-50 px-2 py-0.5 rounded">{addon.price}</span>
                  </div>
                  <p className="text-xs text-slate-500">{addon.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    onClick={() => setEditingAddon(addon)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => deleteAddon(addon.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-5 rounded-2xl bg-white border flex flex-col justify-between transition-all relative ${
                pkg.popular ? 'border-blue-500 shadow-md ring-1 ring-blue-500/20' : 'border-slate-200 shadow-xs'
              }`}
            >
              {pkg.popular === 1 && (
                <span className="absolute -top-2.5 right-4 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
                  <Star size={10} fill="currentColor" /> Popular
                </span>
              )}

              <div>
                {pkg.badge && (
                  <span className="inline-block text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider mb-2">
                    {pkg.badge}
                  </span>
                )}
                <h3 className="text-base font-bold text-slate-900">{pkg.name}</h3>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-slate-900 font-mono">{pkg.price}</span>
                  <span className="text-xs text-slate-400">{pkg.unit || '/Total'}</span>
                </div>

                {/* Breakdown List */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Itemized Breakdown</span>
                  {pkg.breakdown?.map(([label, val], i) => (
                    <div key={i} className="flex justify-between text-[11px] text-slate-600">
                      <span>{label}</span>
                      <span className="font-semibold text-slate-800">{val}</span>
                    </div>
                  ))}
                </div>

                {/* Features List */}
                <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Included Capabilities</span>
                  {pkg.features?.map((f, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                <span className={`text-[11px] font-medium ${pkg.is_active ? 'text-emerald-700' : 'text-slate-400'}`}>
                  {pkg.is_active ? 'Active' : 'Disabled'}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setEditingPkg(pkg)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => deletePackage(pkg.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Package Modal */}
      {editingPkg && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={savePackage} className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white">
              <h3 className="font-bold text-slate-900 text-sm">
                {editingPkg.id ? 'Edit Package Tier' : 'Create New Package Tier'}
              </h3>
              <button type="button" onClick={() => setEditingPkg(null)} className="p-1.5 text-slate-400 hover:text-slate-600">
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Plan Classification</label>
                  <select
                    value={editingPkg.plan_type}
                    onChange={(e) => setEditingPkg({ ...editingPkg, plan_type: e.target.value })}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                  >
                    <option value="rental">Rental Plan (VTU 0)</option>
                    <option value="device">With Device Plan</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold block mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={editingPkg.badge}
                    placeholder="e.g. Most Popular, Advanced"
                    onChange={(e) => setEditingPkg({ ...editingPkg, badge: e.target.value })}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="font-semibold block mb-1">Package Name</label>
                  <input
                    type="text"
                    required
                    value={editingPkg.name}
                    placeholder="e.g. Standard / Gold"
                    onChange={(e) => setEditingPkg({ ...editingPkg, name: e.target.value })}
                    className="w-full p-2 border border-slate-200 rounded-lg"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1">Price</label>
                  <input
                    type="text"
                    required
                    value={editingPkg.price}
                    placeholder="PKR 18,500"
                    onChange={(e) => setEditingPkg({ ...editingPkg, price: e.target.value })}
                    className="w-full p-2 border border-slate-200 rounded-lg font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 py-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingPkg.popular === 1}
                    onChange={(e) => setEditingPkg({ ...editingPkg, popular: e.target.checked ? 1 : 0 })}
                    className="rounded text-blue-600"
                  />
                  <span>Mark as "Most Popular" highlight</span>
                </label>
              </div>

              {/* Breakdown Editor */}
              <div>
                <label className="font-semibold block mb-1">Price Breakdown (Line by Line)</label>
                <div className="space-y-1.5">
                  {editingPkg.breakdown?.map(([lbl, val], idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        value={lbl}
                        onChange={(e) => {
                          const nb = [...editingPkg.breakdown]
                          nb[idx][0] = e.target.value
                          setEditingPkg({ ...editingPkg, breakdown: nb })
                        }}
                        className="flex-1 p-1.5 border border-slate-200 rounded text-xs"
                      />
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => {
                          const nb = [...editingPkg.breakdown]
                          nb[idx][1] = e.target.value
                          setEditingPkg({ ...editingPkg, breakdown: nb })
                        }}
                        className="w-32 p-1.5 border border-slate-200 rounded text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const nb = editingPkg.breakdown.filter((_, i) => i !== idx)
                          setEditingPkg({ ...editingPkg, breakdown: nb })
                        }}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => setEditingPkg({ ...editingPkg, breakdown: [...editingPkg.breakdown, ['Item', 'PKR 0']] })}
                    className="text-blue-600 text-xs font-semibold hover:underline"
                  >
                    + Add Breakdown Row
                  </button>
                </div>
              </div>

              {/* Features Editor */}
              <div>
                <label className="font-semibold block mb-1">Features (One per line)</label>
                <textarea
                  rows={4}
                  value={editingPkg.features?.join('\n')}
                  onChange={(e) => setEditingPkg({ ...editingPkg, features: e.target.value.split('\n').filter(Boolean) })}
                  className="w-full p-2 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-2 bg-slate-50">
              <button
                type="button"
                onClick={() => setEditingPkg(null)}
                className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-200 font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                Save Package
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Addon Modal */}
      {editingAddon && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={saveAddon} className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 p-6 space-y-4 text-xs">
            <h3 className="font-bold text-slate-900 text-sm">{editingAddon.id ? 'Edit Add-on' : 'Add New Hardware Add-on'}</h3>
            <div>
              <label className="font-semibold block mb-1">Name</label>
              <input
                type="text"
                required
                value={editingAddon.name}
                placeholder="e.g. Dash Cam Tracker"
                onChange={(e) => setEditingAddon({ ...editingAddon, name: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Price</label>
              <input
                type="text"
                required
                value={editingAddon.price}
                placeholder="PKR 45,000"
                onChange={(e) => setEditingAddon({ ...editingAddon, price: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="font-semibold block mb-1">Description</label>
              <textarea
                rows={2}
                value={editingAddon.description}
                onChange={(e) => setEditingAddon({ ...editingAddon, description: e.target.value })}
                className="w-full p-2 border border-slate-200 rounded-lg"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditingAddon(null)} className="px-3 py-1.5 text-slate-500">Cancel</button>
              <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white font-semibold rounded-lg">Save Add-on</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
