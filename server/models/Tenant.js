
import mongoose from 'mongoose';
const TenantSchema = new mongoose.Schema({
  slug: { type: String, unique: true, required: true },
  name: String,
  plan: { type: String, default: 'free' }
}, { timestamps: true });
export default mongoose.models.Tenant || mongoose.model('Tenant', TenantSchema);
