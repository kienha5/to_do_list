const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const app = express();
app.use(cors()); // Allows React to talk to this server
app.use(express.json()); // Allows server to understand JSON data

// Connect to Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// ROUTE 1: Get all tasks
app.get('/todos', async (req, res) => {
    const { data, error } = await supabase.from('todos').select('*').order('id', { ascending: true });
    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

// ROUTE 2: Add a new task
app.post('/todos', async (req, res) => {
    const { task } = req.body;
    const { data, error } = await supabase.from('todos').insert([{ task: task }]).select();
    if (error) return res.status(500).json({ error: error.message });
    res.json(data[0]);
});

// ROUTE 3: Delete a task
app.delete('/todos/:id', async (req, res) => {
    const { id } = req.params;
    const { error } = await supabase.from('todos').delete().eq('id', id);
    if (error) return res.status(500).json({ error: error.message });
    res.json({ message: "Deleted successfully" });
});

// Start the server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});