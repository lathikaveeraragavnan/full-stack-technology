const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/placementDB")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

// ✅ Schema + Model (ALL IN ONE FILE)
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    package: {
        type: Number,
        required: true
    }
});

const Student = mongoose.model("Student", studentSchema);

// ✅ HOME ROUTE (shows count)
app.get("/", async (req, res) => {
    try {
        const count = await Student.countDocuments();

        res.send(`
            <html>
            <head>
                <title>Student Placement</title>
            </head>
            <body style="font-family: Arial; text-align:center;">
                <h1>🚀 Student Placement Dashboard</h1>
                <h2>Total Students: ${count}</h2>
                <a href="/students">View All Students</a>
            </body>
            </html>
        `);
    } catch (error) {
        res.status(500).send("Error fetching count");
    }
});

// ✅ CREATE (Add student)
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        const saved = await student.save();

        res.status(201).json({
            message: "Student added",
            data: saved
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ READ (Get all students)
app.get("/students", async (req, res) => {
    try {
        const data = await Student.find();

        res.json({
            count: data.length,
            students: data
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ READ (Get one student)
app.get("/students/:id", async (req, res) => {
    try {
        const data = await Student.findById(req.params.id);
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ UPDATE
app.put("/students/:id", async (req, res) => {
    try {
        const updated = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Student updated",
            data: updated
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ DELETE
app.delete("/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);

        res.json({
            message: "Student deleted"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ✅ Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
