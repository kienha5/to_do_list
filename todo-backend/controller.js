const TodoModel = require('./model');

const addTask = async (req, res) => {
    try {
        const { task } = req.body;
        const newTask = await TodoModel.createTaskInDatabase(task);
        res.json(newTask);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await TodoModel.getAllTasksFromDatabase();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        await TodoModel.deleteTaskFromDatabase(id);
        res.json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { addTask, getTasks, deleteTask };