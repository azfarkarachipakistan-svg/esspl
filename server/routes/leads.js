import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// POST /api/v1/leads (Public submission)
router.post('/', (req, res) => {
  const { name, company, phone, email, city, service_interest, message } = req.body
  if (!name || (!phone && !email)) {
    return res.status(400).json({ error: 'Name and either a phone or email are required' })
  }

  const id = `lead_${Date.now()}_${Math.round(Math.random() * 1e3)}`

  db.prepare(`
    INSERT INTO leads (id, name, company, phone, email, city, service_interest, message, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'new')
  `).run(
    id,
    name,
    company || '',
    phone || '',
    email || '',
    city || 'Karachi',
    service_interest || 'General Security Audit',
    message || ''
  )

  res.status(201).json({ success: true, message: 'Security survey inquiry registered successfully', leadId: id })
})

// GET /api/v1/leads (Admin only)
router.get('/', requireAuth, (req, res) => {
  const { status } = req.query
  let query = 'SELECT * FROM leads WHERE 1=1'
  const params = []

  if (status && status !== 'all') {
    query += ' AND status = ?'
    params.push(status)
  }

  query += ' ORDER BY created_at DESC'
  const leads = db.prepare(query).all(...params)
  res.json({ leads })
})

// PATCH /api/v1/leads/:id/status (Admin only)
router.patch('/:id/status', requireAuth, (req, res) => {
  const { status } = req.body
  db.prepare('UPDATE leads SET status = ? WHERE id = ?').run(status, req.params.id)
  res.json({ success: true, message: 'Lead status updated' })
})

// DELETE /api/v1/leads/:id (Admin only)
router.delete('/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM leads WHERE id = ?').run(req.params.id)
  res.json({ success: true, message: 'Lead record removed' })
})

export default router
