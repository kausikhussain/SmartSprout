import { Request, Response } from 'express';
import Routine from '../models/Routine';
import { AuthRequest } from '../middleware/authMiddleware';
import { Server } from 'socket.io';

export const createRoutine = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, date } = req.body;
    const routine = await Routine.create({
      userId,
      date,
      tasks: [],
    });

    const io: Server = req.app.get('io');
    io.emit('routineCreated', routine);

    res.status(201).json(routine);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getRoutinesByUserAndDate = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { userId, date } = req.query;
    
    let query: any = {};
    if (userId) query.userId = userId;
    if (date) query.date = date;

    const routines = await Routine.find(query).populate('tasks');
    res.json(routines);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
