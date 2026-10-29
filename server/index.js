import express from 'express'
import cors from 'cors'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { initDatabase } from './db.js'

import authRoutes from './routes/auth.js'
import pagesRoutes from './routes/pages.js'
import productsRoutes from './routes/products.js'
import journalRoutes from './routes/journal.js'
import leadsRoutes from './routes/leads.js'
import rfqRoutes from './routes/rfq.js'
import mediaRoutes from './routes/media.js'
import settingsRoutes from './routes/settings.js'
import modulesRoutes from './routes/modules.js'
import esstrackRoutes from './routes/esstrack.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 5001

// Middleware
app.use(cors())
app.use(express.json({ limit: '20mb' }))
app.use(express.urlencoded({ extended: true, limit: '20mb' }))

// Static uploads serving
app.use('/uploads', express.static(path.join(__dirname, '..', 'public', 'uploads')))

// API Routes
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/pages', pagesRoutes)
app.use('/api/v1/products', productsRoutes)
app.use('/api/v1/journal', journalRoutes)
app.use('/api/v1/leads', leadsRoutes)
app.use('/api/v1/rfq', rfqRoutes)
app.use('/api/v1/media', mediaRoutes)
app.use('/api/v1/settings', settingsRoutes)
app.use('/api/v1/esstrack', esstrackRoutes)
app.use('/api/v1', modulesRoutes)


// System Health Check
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'healthy',
    system: 'ESSPL Enterprise CMS & API Gateway',
    timestamp: new Date().toISOString(),
    version: '2.0.0'
  })
})

// Initialize DB schema & Start Listener
initDatabase()

app.listen(PORT, () => {
  console.log(`✓ ESSPL Backend Server listening on http://localhost:${PORT}`)
})
