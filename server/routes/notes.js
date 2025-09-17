
import express from 'express';
import Note from '../models/Note.js';
import Tenant from '../models/Tenant.js';
import { requireAuth } from '../middleware/auth.js';
const router = express.Router();
router.post('/', requireAuth, async (req,res)=>{
  const { title, content } = req.body;
  const tenant = await Tenant.findOne({ slug: req.user.tenant });
  if(!tenant) return res.status(400).json({ error: 'Tenant not found' });
  if(tenant.plan === 'free'){
    const count = await Note.countDocuments({ tenantSlug: tenant.slug });
    if(count >= 3) return res.status(403).json({ error: 'Free plan limit reached' });
  }
  const note = await Note.create({ title, content, tenantSlug: tenant.slug, authorId: req.user.id });
  res.json(note);
});
router.get('/', requireAuth, async (req,res)=>{
  const notes = await Note.find({ tenantSlug: req.user.tenant }).sort({ createdAt: -1 });
  res.json(notes);
});
router.get('/:id', requireAuth, async (req,res)=>{
  const note = await Note.findById(req.params.id);
  if(!note || note.tenantSlug !== req.user.tenant) return res.status(404).json({ error: 'Not found' });
  res.json(note);
});
router.put('/:id', requireAuth, async (req,res)=>{
  const note = await Note.findById(req.params.id);
  if(!note || note.tenantSlug !== req.user.tenant) return res.status(404).json({ error: 'Not found' });
  note.title = req.body.title ?? note.title;
  note.content = req.body.content ?? note.content;
  await note.save();
  res.json(note);
});
router.delete('/:id', requireAuth, async (req,res)=>{
  const note = await Note.findById(req.params.id);
  if(!note || note.tenantSlug !== req.user.tenant) return res.status(404).json({ error: 'Not found' });
  await note.deleteOne();
  res.json({ ok: true });
});
export default router;
