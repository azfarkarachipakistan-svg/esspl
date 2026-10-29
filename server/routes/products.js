import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// GET /api/v1/products
router.get('/', (req, res) => {
  const { cat, search } = req.query
  let query = 'SELECT * FROM products WHERE 1=1'
  const params = []

  if (cat && cat !== 'all') {
    query += ' AND cat = ?'
    params.push(cat)
  }

  if (search) {
    query += ' AND (model LIKE ? OR name LIKE ? OR brand LIKE ?)'
    const s = `%${search}%`
    params.push(s, s, s)
  }

  query += ' ORDER BY sort_order ASC, created_at DESC'
  const raw = db.prepare(query).all(...params)

  const products = raw.map((p) => ({
    ...p,
    specs: JSON.parse(p.specs_json || '[]')
  }))

  res.json({ products })
})

// GET /api/v1/products/:id
router.get('/:id', (req, res) => {
  const p = db.prepare('SELECT * FROM products WHERE id = ? OR model = ?').get(req.params.id, req.params.id)
  if (!p) {
    return res.status(404).json({ error: 'Product not found' })
  }
  res.json({ product: { ...p, specs: JSON.parse(p.specs_json || '[]') } })
})

// POST /api/v1/products (Auth required)
router.post('/', requireAuth, (req, res) => {
  const { model, name, brand, cat, cat_label, specs, image_url, datasheet_url, is_featured, in_stock } = req.body
  if (!model || !name || !brand || !cat) {
    return res.status(400).json({ error: 'Model, name, brand, and category are required' })
  }

  const id = `prod_${model.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now().toString().slice(-4)}`
  const specsJson = JSON.stringify(Array.isArray(specs) ? specs : [])

  try {
    db.prepare(`
      INSERT INTO products (id, model, name, brand, cat, cat_label, specs_json, image_url, datasheet_url, is_featured, in_stock, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM products))
    `).run(
      id,
      model,
      name,
      brand,
      cat,
      cat_label || cat,
      specsJson,
      image_url || null,
      datasheet_url || null,
      is_featured ? 1 : 0,
      in_stock !== undefined ? (in_stock ? 1 : 0) : 1
    )

    res.status(201).json({ success: true, product: { id, model, name, brand, cat, cat_label, specs } })
  } catch (err) {
    res.status(400).json({ error: 'Product with this model code already exists' })
  }
})

// PUT /api/v1/products/:id (Auth required)
router.put('/:id', requireAuth, (req, res) => {
  const { model, name, brand, cat, cat_label, specs, image_url, datasheet_url, is_featured, in_stock, sort_order } = req.body
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id)
  if (!existing) {
    return res.status(404).json({ error: 'Product not found' })
  }

  const specsJson = specs !== undefined ? JSON.stringify(Array.isArray(specs) ? specs : []) : existing.specs_json

  db.prepare(`
    UPDATE products
    SET model = COALESCE(?, model),
        name = COALESCE(?, name),
        brand = COALESCE(?, brand),
        cat = COALESCE(?, cat),
        cat_label = COALESCE(?, cat_label),
        specs_json = ?,
        image_url = COALESCE(?, image_url),
        datasheet_url = COALESCE(?, datasheet_url),
        is_featured = COALESCE(?, is_featured),
        in_stock = COALESCE(?, in_stock),
        sort_order = COALESCE(?, sort_order)
    WHERE id = ?
  `).run(
    model,
    name,
    brand,
    cat,
    cat_label,
    specsJson,
    image_url,
    datasheet_url,
    is_featured !== undefined ? (is_featured ? 1 : 0) : null,
    in_stock !== undefined ? (in_stock ? 1 : 0) : null,
    sort_order,
    req.params.id
  )

  res.json({ success: true, message: 'Product updated successfully' })
})

// DELETE /api/v1/products/:id (Auth required)
router.delete('/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id)
  res.json({ success: true, message: 'Product deleted successfully' })
})

export default router
