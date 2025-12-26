const express = require('express');
const app = express();
const PORT = 6000;


app.use(express.json());


let students = [
  { id: 1, name: 'Alice', major: 'Computer Science' },
  { id: 2, name: 'Bob', major: 'Engineering' }
];


const getNextId = () => {
  if (students.length === 0) return 1;
  const maxId = Math.max(...students.map(s => s.id));
  return maxId + 1;
};


app.get('/api/students', (req, res) => {
  res.json(students);
});


app.get('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).send('Student not found.');
  }
  res.json(student);
});


app.post('/api/students', (req, res) => {
  const { name, major } = req.body;

  if (!name || !major) {
    return res.status(400).send('Name and major are required.');
  }

  const newStudent = {
    id: getNextId(),
    name,
    major
  };
  students.push(newStudent);
  res.status(201).json(newStudent); 
});


app.put('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (!student) {
    return res.status(404).send('Student not found.');
  }

  const { name, major } = req.body;
  if (name) student.name = name;
  if (major) student.major = major;

  res.json(student); 
});


app.delete('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));

  if (studentIndex === -1) {
    return res.status(404).send('Student not found.');
  }

  const deletedStudent = students.splice(studentIndex, 1);
  res.json(deletedStudent[0]); 
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});