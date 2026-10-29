import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// POST /api/v1/rfq (Public submission from website RFQ Basket)
router.post('/', (req, res) => {
  const { client_name, company, phone, email, city, items, notes } = req.body
  if (!client_name || (!phone && !email) || !items || !Array.isArray(items)) {
    return res.status(400).json({ error: 'Client name, contact info, and items list are required' })
  }

  const id = `rfq_${Date.now()}_${Math.round(Math.random() * 1e3)}`
  const itemsJson = JSON.stringify(items)

  db.prepare(`
    INSERT INTO rfq_submissions (id, client_name, company, phone, email, city, items_json, notes, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')
  `).run(
    id,
    client_name,
    company || '',
    phone || '',
    email || '',
    city || 'Karachi',
    itemsJson,
    notes || ''
  )

  res.status(201).json({ success: true, message: 'RFQ quote request registered successfully', rfqId: id })
})

// GET /api/v1/rfq (Admin only)
router.get('/', requireAuth, (req, res) => {
  const { status } = req.query
  let query = 'SELECT * FROM rfq_submissions WHERE 1=1'
  const params = []

  if (status && status !== 'all') {
    query += ' AND status = ?'
    params.push(status)
  }

  query += ' ORDER BY created_at DESC'
  const raw = db.prepare(query).all(...params)

  const rfqs = raw.map((r) => ({
    ...r,
    items: JSON.parse(r.items_json || '[]')
  }))

  res.json({ rfqs })
})

// PATCH /api/v1/rfq/:id/status (Admin only)
router.patch('/:id/status', requireAuth, (req, res) => {
  const { status } = req.body
  db.prepare('UPDATE rfq_submissions SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json({ success: true, message: 'RFQ status updated' })
})

// DELETE /api/v1/rfq/:id (Admin only)
router.delete('/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM rfq_submissions WHERE id = ?').run(req.params.id)
  res.json({ success: true, message: 'RFQ record removed' })
})

export default router
