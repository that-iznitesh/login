
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import Tenant from '../models/Tenant.js';
import User from '../models/User.js';
dotenv.config();
const MONGO = process.env.MONGO_URL || 'mongodb://localhost:27017/notes_saas';
const main = async ()=>{
  await mongoose.connect(MONGO);
  console.log('Connected to mongo for seeding');
  const pass = await bcrypt.hash('password', 10);
  await Tenant.findOneAndUpdate({ slug: 'acme' }, { slug: 'acme', name: 'Acme', plan: 'free' }, { upsert: true, new: true });
  await Tenant.findOneAndUpdate({ slug: 'globex' }, { slug: 'globex', name: 'Globex', plan: 'free' }, { upsert: true, new: true });
  await User.findOneAndUpdate({ email: 'admin@acme.test' }, { email: 'admin@acme.test', password: pass, role: 'Admin', tenantSlug: 'acme' }, { upsert: true });
  await User.findOneAndUpdate({ email: 'user@acme.test' }, { email: 'user@acme.test', password: pass, role: 'Member', tenantSlug: 'acme' }, { upsert: true });
  await User.findOneAndUpdate({ email: 'admin@globex.test' }, { email: 'admin@globex.test', password: pass, role: 'Admin', tenantSlug: 'globex' }, { upsert: true });
  await User.findOneAndUpdate({ email: 'user@globex.test' }, { email: 'user@globex.test', password: pass, role: 'Member', tenantSlug: 'globex' }, { upsert: true });
  console.log('Seeded tenants and users (password: password)');
  process.exit(0);
};
main().catch(e=>{console.error(e);process.exit(1)});
