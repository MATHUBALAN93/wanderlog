import express from 'express'
import { createTrip, getTrips } from '../controllers/tripController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', getTrips)
router.post('/', protect, createTrip)

export default router
