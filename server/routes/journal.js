import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// GET /api/v1/journal
router.get('/', (req, res) => {
  const { all, category } = req.query
  let query = 'SELECT * FROM journal_stories WHERE 1=1'
  const params = []

  if (!all) {
    query += ' AND status = "published"'
  }

  if (category && category !== 'All stories') {
    query += ' AND category = ?'
    params.push(category)
  }

  query += ' ORDER BY sort_order ASC, created_at DESC'
  const raw = db.prepare(query).all(...params)

  const stories = raw.map((s) => ({
    ...s,
    sections: JSON.parse(s.sections_json || '[]')
  }))

  res.json({ stories })
})

// GET /api/v1/journal/:slug
router.get('/:slug', (req, res) => {
  const s = db.prepare('SELECT * FROM journal_stories WHERE slug = ?').get(req.params.slug)
  if (!s) {
    return res.status(404).json({ error: 'Story not found' })
  }
  res.json({ story: { ...s, sections: JSON.parse(s.sections_json || '[]') } })
})

// POST /api/v1/journal (Auth required)
router.post('/', requireAuth, (req, res) => {
  const { slug, title, category, deck, read_time, date_label, accent_color, image_url, video_url, sections, status } = req.body
  if (!slug || !title || !category || !deck) {
    return res.status(400).json({ error: 'Slug, title, category, and deck are required' })
  }

  const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, '-')
  const id = `story_${cleanSlug}`
  const sectionsJson = JSON.stringify(Array.isArray(sections) ? sections : [])

  try {
    db.prepare(`
      INSERT INTO journal_stories (id, slug, title, category, deck, read_time, date_label, accent_color, image_url, video_url, sections_json, status, sort_order)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM journal_stories))
    `).run(
      id,
      cleanSlug,
      title,
      category,
      deck,
      read_time || '5 MIN READ',
      date_label || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      accent_color || '#38BDF8',
      image_url || '/assets/journal/architecture.webp',
      video_url || null,
      sectionsJson,
      status || 'published'
    )

    res.status(201).json({ success: true, story: { id, slug: cleanSlug, title } })
  } catch (err) {
    res.status(400).json({ error: 'Story with this slug already exists' })
  }
})

// PUT /api/v1/journal/:slug (Auth required)
router.put('/:slug', requireAuth, (req, res) => {
  const { title, category, deck, read_time, date_label, accent_color, image_url, video_url, sections, status, sort_order } = req.body
  const existing = db.prepare('SELECT * FROM journal_stories WHERE slug = ?').get(req.params.slug)
  if (!existing) {
    return res.status(404).json({ error: 'Story not found' })
  }

  const sectionsJson = sections !== undefined ? JSON.stringify(Array.isArray(sections) ? sections : []) : existing.sections_json

  db.prepare(`
    UPDATE journal_stories
    SET title = COALESCE(?, title),
        category = COALESCE(?, category),
        deck = COALESCE(?, deck),
        read_time = COALESCE(?, read_time),
        date_label = COALESCE(?, date_label),
        accent_color = COALESCE(?, accent_color),
        image_url = COALESCE(?, image_url),
        video_url = COALESCE(?, video_url),
        sections_json = ?,
        status = COALESCE(?, status),
        sort_order = COALESCE(?, sort_order)
    WHERE slug = ?
  `).run(
    title,
    category,
    deck,
    read_time,
    date_label,
    accent_color,
    image_url,
    video_url,
    sectionsJson,
    status,
    sort_order,
    req.params.slug
  )

  res.json({ success: true, message: 'Story updated successfully' })
})

// DELETE /api/v1/journal/:slug (Auth required)
router.delete('/:slug', requireAuth, (req, res) => {
  db.prepare('DELETE FROM journal_stories WHERE slug = ?').run(req.params.slug)
  res.json({ success: true, message: 'Story deleted successfully' })
})

export default router
