import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// GET /api/v1/pages - List all pages
router.get('/', (req, res) => {
  const pages = db.prepare('SELECT * FROM pages ORDER BY sort_order ASC').all()
  res.json({ pages })
})

// GET /api/v1/pages/:slug - Get page details and all sections
router.get('/:slug', (req, res) => {
  const page = db.prepare('SELECT * FROM pages WHERE slug = ?').get(req.params.slug)
  if (!page) {
    return res.status(404).json({ error: 'Page not found' })
  }

  const rawSections = db.prepare(`
    SELECT * FROM sections 
    WHERE page_slug = ? 
    ORDER BY sort_order ASC
  `).all(req.params.slug)

  const sections = rawSections.map((s) => ({
    ...s,
    content: JSON.parse(s.content_json)
  }))

  res.json({ page, sections })
})

// POST /api/v1/pages - Create a new page (Auth required)
router.post('/', requireAuth, (req, res) => {
  const { slug, title, meta_description } = req.body
  if (!slug || !title) {
    return res.status(400).json({ error: 'Slug and title are required' })
  }

  const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, '-')
  const id = `pg_${cleanSlug}`

  try {
    db.prepare(`
      INSERT INTO pages (id, slug, title, meta_description, is_active, sort_order)
      VALUES (?, ?, ?, ?, 1, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM pages))
    `).run(id, cleanSlug, title, meta_description || '')

    res.status(201).json({ success: true, page: { id, slug: cleanSlug, title, meta_description } })
  } catch (err) {
    res.status(400).json({ error: 'Page with this slug already exists or database error' })
  }
})

// PUT /api/v1/pages/:slug - Update page metadata & visibility (Auth required)
router.put('/:slug', requireAuth, (req, res) => {
  const { title, meta_description, is_active, sort_order } = req.body
  const page = db.prepare('SELECT * FROM pages WHERE slug = ?').get(req.params.slug)
  if (!page) {
    return res.status(404).json({ error: 'Page not found' })
  }

  db.prepare(`
    UPDATE pages 
    SET title = COALESCE(?, title),
        meta_description = COALESCE(?, meta_description),
        is_active = COALESCE(?, is_active),
        sort_order = COALESCE(?, sort_order),
        updated_at = CURRENT_TIMESTAMP
    WHERE slug = ?
  `).run(title, meta_description, is_active !== undefined ? (is_active ? 1 : 0) : null, sort_order, req.params.slug)

  res.json({ success: true, message: 'Page updated successfully' })
})

// DELETE /api/v1/pages/:slug - Delete page (Auth required)
router.delete('/:slug', requireAuth, (req, res) => {
  if (req.params.slug === 'home') {
    return res.status(400).json({ error: 'The Home page cannot be deleted' })
  }

  db.prepare('DELETE FROM sections WHERE page_slug = ?').run(req.params.slug)
  db.prepare('DELETE FROM pages WHERE slug = ?').run(req.params.slug)

  res.json({ success: true, message: 'Page and its sections deleted successfully' })
})

// PUT /api/v1/pages/:slug/sections/:key - Update section content (Auth required)
router.put('/:slug/sections/:key', requireAuth, (req, res) => {
  const { content, section_name, is_visible, sort_order } = req.body
  const existing = db.prepare('SELECT * FROM sections WHERE page_slug = ? AND section_key = ?').get(req.params.slug, req.params.key)

  if (existing) {
    db.prepare(`
      UPDATE sections
      SET content_json = ?,
          section_name = COALESCE(?, section_name),
          is_visible = COALESCE(?, is_visible),
          sort_order = COALESCE(?, sort_order),
          updated_at = CURRENT_TIMESTAMP
      WHERE page_slug = ? AND section_key = ?
    `).run(
      JSON.stringify(content),
      section_name,
      is_visible !== undefined ? (is_visible ? 1 : 0) : null,
      sort_order,
      req.params.slug,
      req.params.key
    )
  } else {
    const id = `sec_${req.params.slug}_${req.params.key}`
    db.prepare(`
      INSERT INTO sections (id, page_slug, section_key, section_name, content_json, is_visible, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      req.params.slug,
      req.params.key,
      section_name || req.params.key,
      JSON.stringify(content),
      is_visible !== undefined ? (is_visible ? 1 : 0) : 1,
      sort_order || 0
    )
  }

  res.json({ success: true, message: 'Section updated successfully' })
})

// PATCH /api/v1/pages/:slug/sections/:key/visibility - Toggle visibility (Auth required)
router.patch('/:slug/sections/:key/visibility', requireAuth, (req, res) => {
  const { is_visible } = req.body
  const val = is_visible ? 1 : 0

  db.prepare(`
    UPDATE sections
    SET is_visible = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE page_slug = ? AND section_key = ?
  `).run(val, req.params.slug, req.params.key)

  res.json({ success: true, is_visible: val })
})

export default router
