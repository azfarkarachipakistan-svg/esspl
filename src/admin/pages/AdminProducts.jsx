import { useState, useEffect } from 'react'
import { apiFetch } from '../api.js'
import {
  Cpu,
  Plus,
  Search,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Trash2,
  Star,
  PackageCheck,
  PackageX,
  X
} from 'lucide-react'

const CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'cctv', label: 'Surveillance & AI Vision' },
  { id: 'access', label: 'Access Control & Biometrics' },
  { id: 'network', label: 'Enterprise Networking' },
  { id: 'fire', label: 'Fire Detection & Safety' },
  { id: 'automation', label: 'Building Management' },
  { id: 'fiber', label: 'Fiber & Structured Cabling' },
]

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCat, setSelectedCat] = useState('all')
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  // Edit / Create modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProd, setEditingProd] = useState(null)
  const [form, setForm] = useState({
    model: '',
    name: '',
    brand: '',
    cat: 'cctv',
    cat_label: 'Surveillance & AI Vision',
    image_url: '',
    datasheet_url: '',
    is_featured: false,
    in_stock: true,
    specs: [{ label: '', value: '' }]
  })
  const [saving, setSaving] = useState(false)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3500)
  }

  const loadProducts = async () => {
    try {
      setLoading(true)
      const data = await apiFetch(`/products?cat=${selectedCat}&search=${encodeURIComponent(search)}`)
      setProducts(data.products || [])
    } catch (err) {
      showToast(err.message || 'Failed to fetch catalog', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [selectedCat])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    loadProducts()
  }

  const toggleFeatured = async (p) => {
    try {
      const next = !p.is_featured
      await apiFetch(`/products/${p.id}`, {
        method: 'PUT',
        body: JSON.stringify({ is_featured: next ? 1 : 0 })
      })
      setProducts(products.map(item => item.id === p.id ? { ...item, is_featured: next ? 1 : 0 } : item))
      showToast(`Product ${p.model} ${next ? 'marked as featured' : 'unfeatured'}.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const toggleStock = async (p) => {
    try {
      const next = !p.in_stock
      await apiFetch(`/products/${p.id}`, {
        method: 'PUT',
        body: JSON.stringify({ in_stock: next ? 1 : 0 })
      })
      setProducts(products.map(item => item.id === p.id ? { ...item, in_stock: next ? 1 : 0 } : item))
      showToast(`Inventory status for ${p.model} updated.`)
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  const openCreateModal = () => {
    setEditingProd(null)
    setForm({
      model: '',
      name: '',
      brand: 'Hikvision',
      cat: 'cctv',
      cat_label: 'Surveillance & AI Vision',
      image_url: './img/products/cctv-bullet.png',
      datasheet_url: '',
      is_featured: false,
      in_stock: true,
      specs: [{ label: 'Sensor', value: '4K Ultra HD CMOS' }, { label: 'Housing', value: 'IP67 Weatherproof' }]
    })
    setModalOpen(true)
  }

  const openEditModal = (p) => {
    setEditingProd(p)
    setForm({
      model: p.model,
      name: p.name,
      brand: p.brand,
      cat: p.cat,
      cat_label: p.cat_label,
      image_url: p.image_url || '',
      datasheet_url: p.datasheet_url || '',
      is_featured: Boolean(p.is_featured),
      in_stock: Boolean(p.in_stock),
      specs: Array.isArray(p.specs) && p.specs.length > 0 ? p.specs : [{ label: '', value: '' }]
    })
    setModalOpen(true)
  }

  const handleSpecChange = (index, field, value) => {
    const updated = [...form.specs]
    updated[index][field] = value
    setForm({ ...form, specs: updated })
  }

  const addSpecRow = () => {
    setForm({ ...form, specs: [...form.specs, { label: '', value: '' }] })
  }

  const removeSpecRow = (index) => {
    const updated = form.specs.filter((_, i) => i !== index)
    setForm({ ...form, specs: updated.length ? updated : [{ label: '', value: '' }] })
  }

  const handleSaveProduct = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const cleanSpecs = form.specs.filter(s => s.label.trim() && s.value.trim())

      if (editingProd) {
        await apiFetch(`/products/${editingProd.id}`, {
          method: 'PUT',
          body: JSON.stringify({
            ...form,
            specs: cleanSpecs,
            is_featured: form.is_featured ? 1 : 0,
            in_stock: form.in_stock ? 1 : 0
          })
        })
        showToast(`Product "${form.model}" updated successfully!`)
      } else {
        await apiFetch('/products', {
          method: 'POST',
          body: JSON.stringify({
            ...form,
            specs: cleanSpecs,
            is_featured: form.is_featured ? 1 : 0,
            in_stock: form.in_stock ? 1 : 0
          })
        })
        showToast(`Product "${form.model}" added to catalog!`)
      }
      setModalOpen(false)
      loadProducts()
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProduct = async (p) => {
    if (!window.confirm(`Delete product ${p.model} (${p.name}) from inventory?`)) return
    try {
      await apiFetch(`/products/${p.id}`, { method: 'DELETE' })
      showToast(`Product ${p.model} removed.`)
      setProducts(products.filter(item => item.id !== p.id))
    } catch (err) {
      showToast(err.message, 'error')
    }
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Toast Alert */}
      {toast && (
        <div
          className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-xl border shadow-lg flex items-center gap-2.5 text-sm animate-fade-in ${
            toast.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Hardware Products & Catalog
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage CCTV cameras, biometric readers, access turnstiles, and enterprise network switches.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add New Hardware</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCat(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                selectedCat === cat.id
                  ? 'bg-blue-600 text-white shadow-xs font-semibold'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200/90'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl border border-slate-200/90 shadow-xs md:w-72">
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search model, brand, spec..."
            className="w-full bg-transparent text-xs text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </form>
      </div>

      {/* Products Table (Clean KWSC style) */}
      <div className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-12 text-center text-slate-400 font-mono text-sm animate-pulse">
            Loading hardware catalog...
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-sm">
            No hardware items found matching criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-wider text-slate-600 bg-slate-50">
                  <th className="py-3 px-4">Hardware Item</th>
                  <th className="py-3 px-4">Brand / Category</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4">Stock Status</th>
                  <th className="py-3 px-4">Key Specs</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors group">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center p-1 shrink-0 overflow-hidden">
                          {p.image_url ? (
                            <img src={p.image_url} alt={p.name} className="w-full h-full object-contain" />
                          ) : (
                            <Cpu size={18} className="text-slate-400" />
                          )}
                        </div>
                        <div>
                          <span className="font-mono text-blue-600 font-bold block">{p.model}</span>
                          <span className="text-slate-900 font-medium line-clamp-1">{p.name}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-slate-800 block">{p.brand}</span>
                        <span className="text-[11px] text-slate-500">{p.cat_label || p.cat}</span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleFeatured(p)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          p.is_featured
                            ? 'bg-amber-50 border-amber-300 text-amber-600'
                            : 'bg-slate-100 border-slate-200 text-slate-400 hover:text-slate-600'
                        }`}
                        title="Toggle Featured on Homepage"
                      >
                        <Star size={14} className={p.is_featured ? 'fill-amber-500' : ''} />
                      </button>
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleStock(p)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                          p.in_stock
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {p.in_stock ? <PackageCheck size={12} /> : <PackageX size={12} />}
                        <span>{p.in_stock ? 'In Stock' : 'Order-to-Build'}</span>
                      </button>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1 max-w-xs">
                        {p.specs?.slice(0, 2).map((s, i) => (
                          <span key={i} className="text-[10px] font-mono bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded text-slate-700">
                            {s.label}: {s.value}
                          </span>
                        ))}
                        {p.specs?.length > 2 && (
                          <span className="text-[10px] text-slate-500 font-mono">+{p.specs.length - 2} more</span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit Specifications"
                        >
                          <Edit2 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Edit / Create Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl p-6 shadow-2xl animate-scale-up my-8 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 shrink-0">
              <div className="flex items-center gap-2">
                <Cpu size={18} className="text-blue-600" />
                <h2 className="text-lg font-display font-bold text-slate-900">
                  {editingProd ? `Edit Product: ${editingProd.model}` : 'Add New Hardware Device'}
                </h2>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 mt-4 overflow-y-auto flex-1 pr-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Model Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="DS-2CD2387G2-LU"
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ColorVu 4K Turret Network Camera"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Brand *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Hikvision / Cisco / Suprema"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Category *
                  </label>
                  <select
                    value={form.cat}
                    onChange={(e) => {
                      const found = CATEGORIES.find(c => c.id === e.target.value)
                      setForm({
                        ...form,
                        cat: e.target.value,
                        cat_label: found ? found.label : e.target.value
                      })
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs focus:bg-white focus:border-blue-600 focus:outline-none cursor-pointer"
                  >
                    {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Hardware Image Asset URL
                  </label>
                  <input
                    type="text"
                    placeholder="./img/products/cctv-bullet.png"
                    value={form.image_url}
                    onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Datasheet PDF Link
                  </label>
                  <input
                    type="text"
                    placeholder="https://... or ./datasheets/..."
                    value={form.datasheet_url}
                    onChange={(e) => setForm({ ...form, datasheet_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-mono focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex items-center gap-6 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_featured}
                    onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Feature on Enterprise Showcase</span>
                </label>

                <label className="flex items-center gap-2 text-xs text-slate-700 font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.in_stock}
                    onChange={(e) => setForm({ ...form, in_stock: e.target.checked })}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span>Ready Stock in Warehouse</span>
                </label>
              </div>

              {/* Specs Builder */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
                    Technical Specifications
                  </label>
                  <button
                    type="button"
                    onClick={addSpecRow}
                    className="text-xs text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
                  >
                    <Plus size={13} />
                    <span>Add Spec Row</span>
                  </button>
                </div>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {form.specs.map((spec, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Spec Label (e.g. Resolution)"
                        value={spec.label}
                        onChange={(e) => handleSpecChange(i, 'label', e.target.value)}
                        className="w-1/3 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none font-mono"
                      />
                      <input
                        type="text"
                        placeholder="Value (e.g. 4K 3840 x 2160 @ 30fps)"
                        value={spec.value}
                        onChange={(e) => handleSpecChange(i, 'value', e.target.value)}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-300 text-xs text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeSpecRow(i)}
                        className="p-1.5 text-slate-400 hover:text-rose-600"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-xs disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
