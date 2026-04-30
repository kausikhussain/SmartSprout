import express from 'express';
import { createTask, getTasks, updateTaskStatus } from '../controllers/taskController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/').post(protect, createTask).get(protect, getTasks);
router.route('/:id/status').patch(protect, updateTaskStatus);

export default router;
