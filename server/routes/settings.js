import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()

// GET /api/v1/settings
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT * FROM site_settings').all()
  const settings = {}
  for (const r of rows) {
    try {
      settings[r.key] = JSON.parse(r.value_json)
    } catch {
      settings[r.key] = r.value_json
    }
  }
  res.json({ settings })
})

// PUT /api/v1/settings/:key (Auth required)
router.put('/:key', requireAuth, (req, res) => {
  const { value } = req.body
  const valJson = JSON.stringify(value)

  db.prepare(`
    INSERT INTO site_settings (key, value_json, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = CURRENT_TIMESTAMP
  `).run(req.params.key, valJson)

  res.json({ success: true, key: req.params.key, value })
})

export default router
