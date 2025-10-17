const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

let tasks = [
    { id: 1, title: 'Comprar leche', completed: false },
    { id: 2, title: 'Pasear al perro', completed: true },
];
let nextId = 3;

// GET /tasks - Obtener todas las tareas
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// POST /tasks - Crear una nueva tarea
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'El título es obligatorio' });
    }
    const newTask = {
        id: nextId++,
        title,
        completed: false,
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// PUT /tasks/:id - Actualizar una tarea existente
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id, 10);
    const { title, completed } = req.body;
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    const updatedTask = { ...tasks[taskIndex] };
    if (title !== undefined) {
        updatedTask.title = title;
    }
    if (completed !== undefined) {
        updatedTask.completed = completed;
    }

    tasks[taskIndex] = updatedTask;
    res.json(updatedTask);
});

// DELETE /tasks/:id - Eliminar una tarea
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id, 10);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    tasks.splice(taskIndex, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Servidor de API escuchando en http://localhost:${port}`);
});
