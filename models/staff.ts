import mongoose, { Schema, Document, Model } from "mongoose";

export interface IStaff extends Document {
  name: string;
  role: string;
    email: string;
    dateJoined: Date;
    status: "active" | "on_leave" | "terminated",
    createdAt: Date,
    updatedAt: Date
}

const StaffSchema = new Schema<IStaff>(
  {
    name: { type: String, required: true },
    role: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    dateJoined: { type: Date, required: true, default: Date.now },
    status: {
      type: String,
      required: true,
      enum: ["active", "on_leave", "terminated"],
      default: "active",
    },
  },
  { timestamps: true }
);

const StaffModel: Model<IStaff> = (mongoose.models.Staff as Model<IStaff>) || mongoose.model<IStaff>("staff", StaffSchema);

export default StaffModel;