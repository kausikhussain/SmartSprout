import mongoose, { Document, Schema } from 'mongoose';

export interface IHomework extends Document {
  subject: string;
  deadline: Date;
  assignedBy: mongoose.Types.ObjectId; // Teacher or Parent
  assignedTo: mongoose.Types.ObjectId[]; // Array of children
}

const homeworkSchema = new Schema<IHomework>(
  {
    subject: { type: String, required: true },
    deadline: { type: Date, required: true },
    assignedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

export default mongoose.model<IHomework>('Homework', homeworkSchema);
