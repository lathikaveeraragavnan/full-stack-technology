const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files from "public" folder
app.use(express.static(path.join(__dirname, "public")));

// In-memory "database"
let students = [];
let idCounter = 1;

// Simulate async DB save
function saveStudent(student) {
    return new Promise((resolve) => {
        setTimeout(() => {
            student.id = idCounter++;
            students.push(student);
            resolve(student);
        }, 500);
    });
}

// Simulate async DB fetch
function getStudents() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(students);
        }, 500);
    });
}

// ✅ Default route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ✅ Add student
app.post("/add-student", async (req, res) => {
    try {
        const { name, company } = req.body;

        if (!name || !company) {
            return res.status(400).json({
                message: "❌ Name and company are required"
            });
        }

        const newStudent = { name, company };
        const savedStudent = await saveStudent(newStudent);

        res.status(201).json({
            message: "✅ Student added successfully",
            data: savedStudent
        });

    } catch (error) {
        res.status(500).json({ message: "❌ Error adding student" });
    }
});

// ✅ Get all students
app.get("/students", async (req, res) => {
    try {
        const data = await getStudents();
        res.json({
            count: data.length,
            students: data
        });
    } catch (error) {
        res.status(500).json({ message: "❌ Error fetching students" });
    }
});

// ✅ Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
