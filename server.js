const express = require('express');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const DATA_FILE = 'students.json';


// Helper function
function readData() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Routes

// Home Route
app.get('/', (req, res) => {
    res.send("Student Portal API is running 🚀");
});

// Get all students
app.get('/students', (req, res) => {
    const data = readData();
    res.json(data);
});

// Add student
app.post('/students', (req, res) => {
    const data = readData();
    const newStudent = {
        id: Date.now(),
        name: req.body.name
    };
    data.push(newStudent);
    writeData(data);
    res.json(newStudent);
});

// Delete student
app.delete('/students/:id', (req, res) => {
    let data = readData();
    data = data.filter(s => s.id != req.params.id);
    writeData(data);
    res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});