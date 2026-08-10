// Import Express framework to create the web server
const express = require("express");

// Create an Express application instance
const app = express();

// Define the port number where the server will listen for requests
const PORT = 3000;

// Enable Express to parse JSON data from incoming requests
app.use(express.json());

// Sample data: Array of student objects stored in memory
const students = [
    {
        id: 1,
        name: "Ved",
        age: 21,
        course: "CSE"
    },
    {
        id: 2,
        name: "Rahul",
        age: 22,
        course: "CSE"
    }
];

// Route 1: GET /api/hello
// Simple test endpoint to check if the API is working
// Returns a welcome message
app.get("/api/hello", (req, res) => {

    res.json({
        message: "Hello from Student API"
    });

});


// Route 2: GET /api/students
// Retrieve all students from the database
// Returns an array of all student objects
app.get("/api/students", (req, res) => {

    res.json({
        students: students
    });

});

// Route 3: POST /api/students
// Add a new student to the database
// Returns success message and the newly created student object
app.post("/api/students", (req, res) => {

    // Get the student data from the request body
    const student = req.body;

    // Automatically generate a new ID for the student
    student.id = students.length + 1;

    // Add the new student to the students array
    students.push(student);

    // Send back a success response with status code 201 (Created)
    res.status(201).json({
        message: "Student added successfully",
        student: student
    });

});



// Start the server and listen for incoming requests on the specified port
app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});