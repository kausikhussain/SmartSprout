import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  role: 'parent' | 'child' | 'teacher';
  email: string;
  password?: string;
  linkedAccounts: mongoose.Types.ObjectId[];
  points: number;
  streak: number;
  badges: string[];
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    role: { type: String, enum: ['parent', 'child', 'teacher'], required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String }, // Optional because children might just log in via a parent's account or simplified code
    linkedAccounts: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    points: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    badges: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model<IUser>('User', userSchema);
