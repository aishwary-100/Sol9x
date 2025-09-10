const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { verifyToken, requireRole } = require('../middleware/authMiddleware');

// Admin: view all students
router.get('/', verifyToken, requireRole(['Admin']), async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

// Admin: add student
router.post('/', verifyToken, requireRole(['Admin']), async (req, res) => {
  try {
    const { name, email, course, enrollmentDate } = req.body;
    const existing = await Student.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Student email already exists' });

    const student = await Student.create({ name, email, course, enrollmentDate });
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: edit student
router.put('/:id', verifyToken, requireRole(['Admin']), async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: delete
router.delete('/:id', verifyToken, requireRole(['Admin']), async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Student: update their own profile
router.put('/profile', verifyToken, requireRole(['Student']), async (req, res) => {
  try {
    const { email } = req.user;
    const updated = await Student.findOneAndUpdate({ email }, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
