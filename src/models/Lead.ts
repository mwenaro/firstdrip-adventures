import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILead extends Document {
  name?: string;
  email: string;
  source?: string;
  utm_source?: string;
  utm_campaign?: string;
  meta?: Record<string, any>;
  createdAt?: Date;
  updatedAt?: Date;
}

const LeadSchema: Schema = new Schema<ILead>(
  {
    name: { type: String, required: false, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    source: { type: String, required: false },
    utm_source: { type: String, required: false },
    utm_campaign: { type: String, required: false },
    meta: { type: Schema.Types.Mixed, required: false },
  },
  { timestamps: true }
);

export const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
