import { Router } from 'express'
import bcrypt from 'bcryptjs'
import { db } from '../db.js'
import { generateToken, requireAuth } from '../middleware/auth.js'

const router = Router()

// POST /api/v1/auth/login
router.post('/login', (req, res) => {
  const { username, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' })
  }

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username)
  if (!user) {
    return res.status(401).json({ error: 'Invalid username or password' })
  }

  const match = bcrypt.compareSync(password, user.password_hash)
  if (!match) {
    return res.status(401).json({ error: 'Invalid username or password' })
  }

  const token = generateToken({ id: user.id, username: user.username, role: user.role })
  res.json({
    token,
    user: { id: user.id, username: user.username, email: user.email, role: user.role }
  })
})

// GET /api/v1/auth/me
router.get('/me', requireAuth, (req, res) => {
  const user = db.prepare('SELECT id, username, email, role, created_at FROM users WHERE id = ?').get(req.user.id)
  if (!user) {
    return res.status(404).json({ error: 'User not found' })
  }
  res.json({ user })
})

// POST /api/v1/auth/change-password
router.post('/change-password', requireAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current and new password required' })
  }

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id)
  const match = bcrypt.compareSync(currentPassword, user.password_hash)
  if (!match) {
    return res.status(400).json({ error: 'Incorrect current password' })
  }

  const newHash = bcrypt.hashSync(newPassword, 10)
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(newHash, req.user.id)
  res.json({ success: true, message: 'Password updated successfully' })
})

export default router
