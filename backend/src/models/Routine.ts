import mongoose, { Document, Schema } from 'mongoose';

export interface IRoutine extends Document {
  userId: mongoose.Types.ObjectId; // The child this routine belongs to
  date: string; // e.g. "YYYY-MM-DD"
  tasks: mongoose.Types.ObjectId[];
}

const routineSchema = new Schema<IRoutine>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: String, required: true },
    tasks: [{ type: Schema.Types.ObjectId, ref: 'Task' }],
  },
  { timestamps: true }
);

export default mongoose.model<IRoutine>('Routine', routineSchema);
