
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: Number,
    course: String,
    age: Number
});

// Student Model
const Student = mongoose.model('Student', studentSchema);


// 1. POST - Add a new student
app.post('/students', async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student added successfully",
            student
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 2. GET - Retrieve all students
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 3. PUT - Update a student by ID
app.put('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            student
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// 4. DELETE - Delete a student by ID
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
    console.log("http://localhost:3000");
});
