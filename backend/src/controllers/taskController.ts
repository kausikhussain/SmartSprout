import { Request, Response } from 'express';
import Task from '../models/Task';
import Routine from '../models/Routine';
import User from '../models/User';
import { AuthRequest } from '../middleware/authMiddleware';
import { Server } from 'socket.io';

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, type, time, routineId } = req.body;
    const task = await Task.create({
      title,
      type,
      time,
      assignedBy: req.user._id,
    });

    if (routineId) {
      const routine = await Routine.findById(routineId);
      if (routine) {
        routine.tasks.push(task._id);
        await routine.save();
      }
    }

    const io: Server = req.app.get('io');
    io.emit('taskCreated', task); // In production, we'd emit to a specific family room

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateTaskStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const task = await Task.findById(id);
    if (!task) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }

    const wasPending = task.status === 'pending';
    task.status = status;
    await task.save();

    const io: Server = req.app.get('io');
    
    // Gamification Engine: Award points
    if (wasPending && status === 'completed') {
      const user = await User.findById(req.user._id);
      if (user) {
        user.points += 10;
        await user.save();
        io.emit('pointsUpdated', { userId: user._id, points: user.points });
      }
    }

    io.emit('taskUpdated', task); // Emit to room

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
