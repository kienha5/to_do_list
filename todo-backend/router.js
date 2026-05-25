const express = require('express');
const cors = require('cors');
const TodoController = require('./controller');

const app = express();
app.use(cors());
app.use(express.json());

// The complete Router map!
app.post('/todos', TodoController.addTask);
app.get('/todos', TodoController.getTasks);           // Added this!
app.delete('/todos/:id', TodoController.deleteTask);  // Added this!

app.listen(3000, () => {
    console.log('MVC Server running on http://localhost:3000');
});