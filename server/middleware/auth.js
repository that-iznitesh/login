
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
export async function requireAuth(req,res,next){
  try{
    const auth = req.headers.authorization || '';
    if(!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'No token' });
    const token = auth.slice(7);
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.sub);
    if(!user) return res.status(401).json({ error: 'Invalid user' });
    req.user = { id: user._id, email: user.email, role: user.role, tenant: user.tenantSlug };
    next();
  }catch(e){ console.error(e); return res.status(401).json({ error: 'Auth failed' }); }
}
