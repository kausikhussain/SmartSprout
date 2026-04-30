import express from 'express';
import { createRoutine, getRoutinesByUserAndDate } from '../controllers/routineController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/').post(protect, createRoutine).get(protect, getRoutinesByUserAndDate);

export default router;
