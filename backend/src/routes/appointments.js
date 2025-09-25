const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const { Appointment, User } = require('../models');

// List appointments (requires auth)
router.get('/', auth, async (req, res) => {
  try {
    const appts = await Appointment.findAll({
      include: [{ model: User, as: 'user', attributes: ['id', 'email', 'name'] }],
      order: [['startsAt', 'ASC']]
    });
    res.json({ success: true, data: appts });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

router.post('/', auth, async (req, res) => {
  const { title, description, startsAt, durationMinutes } = req.body;
  if (!title || !startsAt)
    return res.status(400).json({ success: false, error: 'title and startsAt required' });
  try {
    const userId = req.user.userId;
    const a = await Appointment.create({ title, description, startsAt, durationMinutes, userId });
    res.status(201).json({ success: true, data: a });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id);
    if (!a) return res.status(404).json({ success: false, error: 'Not found' });
    res.json({ success: true, data: a });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id);
    if (!a) return res.status(404).json({ success: false, error: 'Not found' });
    await a.update(req.body);
    res.json({ success: true, data: a });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const a = await Appointment.findByPk(req.params.id);
    if (!a) return res.status(404).json({ success: false, error: 'Not found' });
    await a.destroy();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

module.exports = router;
