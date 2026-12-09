
const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

// Define student schema
const studentSchema = new mongoose.Schema({
    name: String,
    roll_number: Number
});

// Create model
const Student = mongoose.model('Student', studentSchema, 'Form');

// Display form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Store form data
app.post('/add-student', async (req, res) => {

    const student = new Student({
        name: req.body.name,
        roll_number: req.body.roll_number
    });

    await student.save();

    res.send("Student data saved successfully!");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
