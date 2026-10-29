import { Router } from 'express'
import { db } from '../db.js'
import { requireAuth } from '../middleware/auth.js'
import bcrypt from 'bcryptjs'

const router = Router()

// Helper to log audit events
export function logAudit(username, action, entityType, entityId, details) {
  try {
    const id = `aud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    db.prepare(`
      INSERT INTO audit_logs (id, username, action, entity_type, entity_id, details)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(id, username || 'system', action, entityType, String(entityId || ''), String(details || ''))
  } catch (e) {
    console.error('Audit log write error:', e)
  }
}

/* ================= 1. SERVICES & SOLUTIONS ================= */
router.get('/services', (req, res) => {
  const rows = db.prepare('SELECT * FROM services ORDER BY sort_order ASC, created_at DESC').all()
  const services = rows.map(s => ({
    ...s,
    features: JSON.parse(s.features_json || '[]')
  }))
  res.json({ services })
})

router.post('/services', requireAuth, (req, res) => {
  const { title, tagline, category, description, features, icon_name, image_url } = req.body
  if (!title || !category) return res.status(400).json({ error: 'Title and category are required' })

  const id = `srv_${Date.now()}`
  const featuresJson = JSON.stringify(Array.isArray(features) ? features : [])

  db.prepare(`
    INSERT INTO services (id, title, tagline, category, description, features_json, icon_name, image_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM services))
  `).run(id, title, tagline || '', category, description || '', featuresJson, icon_name || 'ShieldCheck', image_url || './img/soc-wall.jpg')

  logAudit(req.user.username, 'CREATE_SERVICE', 'services', id, `Created service "${title}"`)
  res.status(201).json({ success: true, id })
})

router.put('/services/:id', requireAuth, (req, res) => {
  const { title, tagline, category, description, features, icon_name, image_url, is_active } = req.body
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Service not found' })

  const featuresJson = features !== undefined ? JSON.stringify(Array.isArray(features) ? features : []) : existing.features_json

  db.prepare(`
    UPDATE services
    SET title = COALESCE(?, title),
        tagline = COALESCE(?, tagline),
        category = COALESCE(?, category),
        description = COALESCE(?, description),
        features_json = ?,
        icon_name = COALESCE(?, icon_name),
        image_url = COALESCE(?, image_url),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(title, tagline, category, description, featuresJson, icon_name, image_url, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_SERVICE', 'services', req.params.id, `Updated service "${title || existing.title}"`)
  res.json({ success: true })
})

router.delete('/services/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM services WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_SERVICE', 'services', req.params.id, 'Deleted service record')
  res.json({ success: true })
})

/* ================= 2. FAQS ================= */
router.get('/faqs', (req, res) => {
  const faqs = db.prepare('SELECT * FROM faqs ORDER BY sort_order ASC, created_at DESC').all()
  res.json({ faqs })
})

router.post('/faqs', requireAuth, (req, res) => {
  const { question, answer, category } = req.body
  if (!question || !answer) return res.status(400).json({ error: 'Question and answer are required' })

  const id = `faq_${Date.now()}`
  db.prepare(`
    INSERT INTO faqs (id, question, answer, category, sort_order)
    VALUES (?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM faqs))
  `).run(id, question, answer, category || 'General Security')

  logAudit(req.user.username, 'CREATE_FAQ', 'faqs', id, `Created FAQ: ${question.slice(0, 40)}...`)
  res.status(201).json({ success: true, id })
})

router.put('/faqs/:id', requireAuth, (req, res) => {
  const { question, answer, category, is_active } = req.body
  db.prepare(`
    UPDATE faqs
    SET question = COALESCE(?, question),
        answer = COALESCE(?, answer),
        category = COALESCE(?, category),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(question, answer, category, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_FAQ', 'faqs', req.params.id, 'Updated FAQ record')
  res.json({ success: true })
})

router.delete('/faqs/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM faqs WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_FAQ', 'faqs', req.params.id, 'Deleted FAQ')
  res.json({ success: true })
})

/* ================= 3. CAREERS & APPLICANTS ================= */
router.get('/careers', (req, res) => {
  const rows = db.prepare('SELECT * FROM careers ORDER BY created_at DESC').all()
  const careers = rows.map(c => ({
    ...c,
    requirements: JSON.parse(c.requirements_json || '[]')
  }))
  res.json({ careers })
})

router.post('/careers', requireAuth, (req, res) => {
  const { title, department, location, type, experience, description, requirements } = req.body
  if (!title || !department) return res.status(400).json({ error: 'Title and department are required' })

  const id = `car_${Date.now()}`
  const reqsJson = JSON.stringify(Array.isArray(requirements) ? requirements : [])

  db.prepare(`
    INSERT INTO careers (id, title, department, location, type, experience, description, requirements_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, department, location || 'Karachi, Pakistan', type || 'Full-time', experience || '2+ Years', description || '', reqsJson)

  logAudit(req.user.username, 'CREATE_CAREER', 'careers', id, `Created job opening "${title}"`)
  res.status(201).json({ success: true, id })
})

router.put('/careers/:id', requireAuth, (req, res) => {
  const { title, department, location, type, experience, description, requirements, is_active } = req.body
  const existing = db.prepare('SELECT * FROM careers WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Career not found' })

  const reqsJson = requirements !== undefined ? JSON.stringify(Array.isArray(requirements) ? requirements : []) : existing.requirements_json

  db.prepare(`
    UPDATE careers
    SET title = COALESCE(?, title),
        department = COALESCE(?, department),
        location = COALESCE(?, location),
        type = COALESCE(?, type),
        experience = COALESCE(?, experience),
        description = COALESCE(?, description),
        requirements_json = ?,
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(title, department, location, type, experience, description, reqsJson, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_CAREER', 'careers', req.params.id, `Updated career "${title || existing.title}"`)
  res.json({ success: true })
})

router.delete('/careers/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM careers WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_CAREER', 'careers', req.params.id, 'Deleted career posting')
  res.json({ success: true })
})

// Job Applications
router.get('/applications', requireAuth, (req, res) => {
  const applications = db.prepare('SELECT * FROM job_applications ORDER BY created_at DESC').all()
  res.json({ applications })
})

router.post('/applications', (req, res) => {
  const { career_id, job_title, applicant_name, email, phone, experience_years, cover_letter } = req.body
  if (!applicant_name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required' })
  }
  const id = `app_${Date.now()}`
  db.prepare(`
    INSERT INTO job_applications (id, career_id, job_title, applicant_name, email, phone, experience_years, cover_letter)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, career_id || null, job_title || 'General Application', applicant_name, email, phone, experience_years || '', cover_letter || '')

  res.status(201).json({ success: true, message: 'Application submitted successfully', id })
})

/* ================= 4. LEADERSHIP ================= */
router.get('/leadership', (req, res) => {
  const leadership = db.prepare('SELECT * FROM leadership ORDER BY sort_order ASC, created_at DESC').all()
  res.json({ leadership, leaders: leadership })
})

router.post('/leadership', requireAuth, (req, res) => {
  const { name, role, designation, bio, image_url } = req.body
  if (!name || !role) return res.status(400).json({ error: 'Name and role are required' })

  const id = `lead_${Date.now()}`
  db.prepare(`
    INSERT INTO leadership (id, name, role, designation, bio, image_url, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM leadership))
  `).run(id, name, role, designation || '', bio || '', image_url || './img/office-team.jpg')

  logAudit(req.user.username, 'CREATE_LEADER', 'leadership', id, `Added executive: ${name}`)
  res.status(201).json({ success: true, id })
})

router.put('/leadership/:id', requireAuth, (req, res) => {
  const { name, role, designation, bio, image_url, is_active } = req.body
  db.prepare(`
    UPDATE leadership
    SET name = COALESCE(?, name),
        role = COALESCE(?, role),
        designation = COALESCE(?, designation),
        bio = COALESCE(?, bio),
        image_url = COALESCE(?, image_url),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(name, role, designation, bio, image_url, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_LEADER', 'leadership', req.params.id, 'Updated leader profile')
  res.json({ success: true })
})

router.delete('/leadership/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM leadership WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_LEADER', 'leadership', req.params.id, 'Deleted leader profile')
  res.json({ success: true })
})

/* ================= 5. REFERENCE DEPLOYMENTS ================= */
router.get('/deployments', (req, res) => {
  const rows = db.prepare('SELECT * FROM deployments ORDER BY sort_order ASC, created_at DESC').all()
  const deployments = rows.map(d => ({
    ...d,
    highlights: JSON.parse(d.highlights_json || '[]')
  }))
  res.json({ deployments })
})

router.post('/deployments', requireAuth, (req, res) => {
  const { title, client_name, category, location, description, highlights, image_url, badge } = req.body
  if (!title || !client_name) return res.status(400).json({ error: 'Title and client are required' })

  const id = `dep_${Date.now()}`
  const highlightsJson = JSON.stringify(Array.isArray(highlights) ? highlights : [])

  db.prepare(`
    INSERT INTO deployments (id, title, client_name, category, location, description, highlights_json, image_url, badge, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM deployments))
  `).run(id, title, client_name, category || 'Case Study', location || 'Karachi, Pakistan', description || '', highlightsJson, image_url || './img/stadium.jpg', badge || '')

  logAudit(req.user.username, 'CREATE_DEPLOYMENT', 'deployments', id, `Added reference deployment "${title}"`)
  res.status(201).json({ success: true, id })
})

router.put('/deployments/:id', requireAuth, (req, res) => {
  const { title, client_name, category, location, description, highlights, image_url, badge, is_active } = req.body
  const existing = db.prepare('SELECT * FROM deployments WHERE id = ?').get(req.params.id)
  if (!existing) return res.status(404).json({ error: 'Deployment not found' })

  const highlightsJson = highlights !== undefined ? JSON.stringify(Array.isArray(highlights) ? highlights : []) : existing.highlights_json

  db.prepare(`
    UPDATE deployments
    SET title = COALESCE(?, title),
        client_name = COALESCE(?, client_name),
        category = COALESCE(?, category),
        location = COALESCE(?, location),
        description = COALESCE(?, description),
        highlights_json = ?,
        image_url = COALESCE(?, image_url),
        badge = COALESCE(?, badge),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(title, client_name, category, location, description, highlightsJson, image_url, badge, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_DEPLOYMENT', 'deployments', req.params.id, 'Updated deployment case study')
  res.json({ success: true })
})

router.delete('/deployments/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM deployments WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_DEPLOYMENT', 'deployments', req.params.id, 'Deleted deployment case study')
  res.json({ success: true })
})

/* ================= 6. POPUPS & BANNERS ================= */
router.get('/popups', (req, res) => {
  const popups = db.prepare('SELECT * FROM popups ORDER BY created_at DESC').all()
  res.json({ popups })
})

router.post('/popups', requireAuth, (req, res) => {
  const { title, message, type, action_text, action_url, is_active } = req.body
  if (!title || !message) return res.status(400).json({ error: 'Title and message required' })

  const id = `pop_${Date.now()}`
  db.prepare(`
    INSERT INTO popups (id, title, message, type, action_text, action_url, is_active)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, message, type || 'announcement', action_text || '', action_url || '', is_active ? 1 : 0)

  logAudit(req.user.username, 'CREATE_POPUP', 'popups', id, `Created site popup alert: ${title}`)
  res.status(201).json({ success: true, id })
})

router.put('/popups/:id', requireAuth, (req, res) => {
  const { title, message, type, action_text, action_url, is_active } = req.body
  db.prepare(`
    UPDATE popups
    SET title = COALESCE(?, title),
        message = COALESCE(?, message),
        type = COALESCE(?, type),
        action_text = COALESCE(?, action_text),
        action_url = COALESCE(?, action_url),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(title, message, type, action_text, action_url, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_POPUP', 'popups', req.params.id, 'Updated site popup alert')
  res.json({ success: true })
})

router.delete('/popups/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM popups WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_POPUP', 'popups', req.params.id, 'Deleted popup alert')
  res.json({ success: true })
})

/* ================= 7. NAVIGATION ITEMS ================= */
router.get('/navigation', (req, res) => {
  const items = db.prepare('SELECT * FROM navigation_items ORDER BY sort_order ASC').all()
  res.json({ items })
})

router.post('/navigation', requireAuth, (req, res) => {
  const { label, path, badge } = req.body
  if (!label || !path) return res.status(400).json({ error: 'Label and path are required' })

  const id = `nav_${Date.now()}`
  db.prepare(`
    INSERT INTO navigation_items (id, label, path, badge, sort_order)
    VALUES (?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM navigation_items))
  `).run(id, label, path, badge || '')

  logAudit(req.user.username, 'CREATE_NAVIGATION', 'navigation', id, `Created nav link: ${label}`)
  res.status(201).json({ success: true, id })
})

router.put('/navigation/:id', requireAuth, (req, res) => {
  const { label, path, badge, is_visible, sort_order } = req.body
  db.prepare(`
    UPDATE navigation_items
    SET label = COALESCE(?, label),
        path = COALESCE(?, path),
        badge = COALESCE(?, badge),
        is_visible = COALESCE(?, is_visible),
        sort_order = COALESCE(?, sort_order)
    WHERE id = ?
  `).run(label, path, badge, is_visible !== undefined ? (is_visible ? 1 : 0) : null, sort_order, req.params.id)

  logAudit(req.user.username, 'UPDATE_NAVIGATION', 'navigation', req.params.id, 'Updated nav link')
  res.json({ success: true })
})

router.delete('/navigation/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM navigation_items WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_NAVIGATION', 'navigation', req.params.id, 'Deleted nav link')
  res.json({ success: true })
})

/* ================= 8. STATS & COUNTERS ================= */
router.get('/stats', (req, res) => {
  const stats = db.prepare('SELECT * FROM stats ORDER BY sort_order ASC, created_at DESC').all()
  res.json({ stats })
})

router.post('/stats', requireAuth, (req, res) => {
  const { metric_key, value, unit, label, description } = req.body
  if (!label || !value) return res.status(400).json({ error: 'Label and value are required' })

  const id = `stat_${Date.now()}`
  db.prepare(`
    INSERT INTO stats (id, metric_key, value, unit, label, description, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM stats))
  `).run(id, metric_key || id, value, unit || '+', label, description || '')

  logAudit(req.user.username, 'CREATE_STAT', 'stats', id, `Created metric: ${label} (${value}${unit || ''})`)
  res.status(201).json({ success: true, id })
})

router.put('/stats/:id', requireAuth, (req, res) => {
  const { metric_key, value, unit, label, description, is_active } = req.body
  db.prepare(`
    UPDATE stats
    SET metric_key = COALESCE(?, metric_key),
        value = COALESCE(?, value),
        unit = COALESCE(?, unit),
        label = COALESCE(?, label),
        description = COALESCE(?, description),
        is_active = COALESCE(?, is_active)
    WHERE id = ?
  `).run(metric_key, value, unit, label, description, is_active !== undefined ? (is_active ? 1 : 0) : null, req.params.id)

  logAudit(req.user.username, 'UPDATE_STAT', 'stats', req.params.id, 'Updated metric counter')
  res.json({ success: true })
})

router.delete('/stats/:id', requireAuth, (req, res) => {
  db.prepare('DELETE FROM stats WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_STAT', 'stats', req.params.id, 'Deleted metric counter')
  res.json({ success: true })
})

/* ================= 9. OPERATORS & USERS ================= */
router.get('/users', requireAuth, (req, res) => {
  const users = db.prepare('SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC').all()
  res.json({ users })
})

router.post('/users', requireAuth, (req, res) => {
  const { username, password, email, role } = req.body
  if (!username || !password) return res.status(400).json({ error: 'Username and password are required' })

  const salt = bcrypt.genSaltSync(10)
  const passwordHash = bcrypt.hashSync(password, salt)
  const id = `usr_${Date.now()}`

  try {
    db.prepare(`
      INSERT INTO users (id, username, password_hash, email, role)
      VALUES (?, ?, ?, ?, ?)
    `).run(id, username, passwordHash, email || '', role || 'editor')

    logAudit(req.user.username, 'CREATE_OPERATOR', 'users', id, `Created operator account: ${username} (${role || 'editor'})`)
    res.status(201).json({ success: true, id, username })
  } catch (err) {
    res.status(400).json({ error: 'Username or email already in use' })
  }
})

router.delete('/users/:id', requireAuth, (req, res) => {
  if (req.user.id === req.params.id) {
    return res.status(400).json({ error: 'You cannot delete your own active operator account' })
  }
  db.prepare('DELETE FROM users WHERE id = ?').run(req.params.id)
  logAudit(req.user.username, 'DELETE_OPERATOR', 'users', req.params.id, 'Deleted operator account')
  res.json({ success: true })
})

/* ================= 9. AUDIT TRAIL ================= */
router.get('/audit', requireAuth, (req, res) => {
  const logs = db.prepare('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 150').all()
  res.json({ logs })
})

export default router
