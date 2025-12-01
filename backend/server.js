const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Task = require('./models/Task');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connecté"))
    .catch(err => console.log("Erreur MongoDB:", err));

// GET : récupérer toutes les tâches
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Erreur récupération tâches" });
    }
});

// POST : ajouter une tâche
app.post('/api/tasks', async (req, res) => {
    try {
        const newTask = new Task({ title: req.body.title });
        await newTask.save();
        res.json(newTask);
    } catch (error) {
        res.status(500).json({ message: "Erreur ajout tâche" });
    }
});

app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
});
