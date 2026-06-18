import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import postRoutes from './routes/postRoutes.js'
import tripRoutes from './routes/tripRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ ok: true, message: 'WanderLog backend is running' }))
app.use('/api/auth', authRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/trips', tripRoutes)

await connectDB()

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
