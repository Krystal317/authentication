const express = require('express');
const Student = require('../models/student');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');

dotenv.config();
const router = express.Router();





// ✅ Register Student
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if student already exists
        let student = await Student.findOne({ email });
        if (student) return res.status(400).json({ message: 'Student already exists' });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        student = new Student({ name, email, password: hashedPassword });
        await student.save();

        res.status(201).json({ message: 'Student registered successfully', student });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Login Student
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find student by email
        const student = await Student.findOne({ email });
        if (!student) return res.status(400).json({ message: 'Invalid email or password' });

        // Compare passwords
        const isMatch = await bcrypt.compare(password, student.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid email or password' });

        // Generate JWT token
        const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

// ✅ Protected Route (Example: Student Profile)
router.get('/profile', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ message: 'Unauthorized' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const student = await Student.findById(decoded.id).select('-password'); // Exclude password from response

        if (!student) return res.status(404).json({ message: 'Student not found' });

        res.status(200).json(student);
    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
});

module.exports = router;
