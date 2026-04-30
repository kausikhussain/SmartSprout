import mongoose, { Document, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  type: 'homework' | 'class' | 'activity';
  time: string; // e.g. "09:00 AM" or "14:00"
  status: 'pending' | 'completed';
  assignedBy?: mongoose.Types.ObjectId; // Reference to User (parent/teacher)
}

const taskSchema = new Schema<ITask>(
  {
    title: { type: String, required: true },
    type: { type: String, enum: ['homework', 'class', 'activity'], required: true },
    time: { type: String, required: true },
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    assignedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model<ITask>('Task', taskSchema);
