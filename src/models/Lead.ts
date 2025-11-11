import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILead extends Document {
  name?: string;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const LeadSchema: Schema = new Schema<ILead>(
  {
    name: { type: String, required: false, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
  },
  { timestamps: true }
);

export const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
