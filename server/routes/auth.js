
import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  if(!email || !password) return res.status(400).json({ error: 'Missing' });
  const user = await User.findOne({ email });
  if(!user) return res.status(401).json({ error: 'Invalid' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(401).json({ error: 'Invalid' });
  const token = jwt.sign({ sub: user._id, email: user.email, role: user.role, tenant: user.tenantSlug }, JWT_SECRET, { expiresIn: '8h' });
  res.json({ token });
});
export default router;
