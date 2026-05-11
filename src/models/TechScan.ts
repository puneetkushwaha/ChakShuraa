import mongoose from 'mongoose';

const TechScanSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String },
  link: { type: String },
  source: { type: String }, // e.g., 'ArXiv', 'PatentDB', 'News'
  category: { type: String },
  trl: { type: Number, default: 3 },
  impact: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
  publishedDate: { type: Date },
}, { timestamps: true });

export default mongoose.models.TechScan || mongoose.model('TechScan', TechScanSchema);
