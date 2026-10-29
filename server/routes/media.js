import { Router } from 'express'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { upload } from '../middleware/upload.js'
import { requireAuth } from '../middleware/auth.js'

const router = Router()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const uploadDir = path.join(__dirname, '..', '..', 'public', 'uploads')
const videoDir = path.join(__dirname, '..', '..', 'public', 'videos')

// Helper to list directory files
function scanDirectory(dir, publicPrefix) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter(f => !f.startsWith('.')).map(filename => {
    const filePath = path.join(dir, filename)
    const stats = fs.statSync(filePath)
    const ext = path.extname(filename).toLowerCase()
    let type = 'file'
    if (['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif'].includes(ext)) type = 'image'
    else if (['.mp4', '.webm', '.ogg'].includes(ext)) type = 'video'
    else if (['.pdf'].includes(ext)) type = 'document'

    return {
      filename,
      url: `${publicPrefix}/${filename}`,
      sizeBytes: stats.size,
      sizeFormatted: (stats.size / (1024 * 1024)).toFixed(2) + ' MB',
      type,
      updatedAt: stats.mtime
    }
  })
}

// GET /api/v1/media - List all assets
router.get('/', (req, res) => {
  const uploads = scanDirectory(uploadDir, './uploads')
  const videos = scanDirectory(videoDir, './videos')
  res.json({ files: [...uploads, ...videos].sort((a, b) => b.updatedAt - a.updatedAt) })
})

// POST /api/v1/media/upload - Upload file (Auth required)
router.post('/upload', requireAuth, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file was uploaded' })
  }

  const url = `./uploads/${req.file.filename}`
  res.status(201).json({
    success: true,
    file: {
      filename: req.file.filename,
      url,
      sizeBytes: req.file.size,
      mimetype: req.file.mimetype
    }
  })
})

// DELETE /api/v1/media/:filename (Auth required)
router.delete('/:filename', requireAuth, (req, res) => {
  const safeFilename = path.basename(req.params.filename)
  const targetPath = path.join(uploadDir, safeFilename)

  if (fs.existsSync(targetPath)) {
    fs.unlinkSync(targetPath)
    return res.json({ success: true, message: 'File deleted from uploads' })
  }

  res.status(404).json({ error: 'File not found or cannot be deleted' })
})

export default router
