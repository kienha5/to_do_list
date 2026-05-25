const supabase = require('./supabaseClient');

// Recipe 1: Add a task
const createTaskInDatabase = async (taskText) => {
    const { data, error } = await supabase.from('todos').insert([{ task: taskText }]).select();
    if (error) throw error;
    return data[0];
};

// Recipe 2: Get all tasks
const getAllTasksFromDatabase = async () => {
    const { data, error } = await supabase.from('todos').select('*').order('id', { ascending: true });
    if (error) throw error;
    return data;
};

// Recipe 3: Delete a task
const deleteTaskFromDatabase = async (id) => {
    const { error } = await supabase.from('todos').delete().eq('id', id);
    if (error) throw error;
    return true;
};

module.exports = { createTaskInDatabase, getAllTasksFromDatabase, deleteTaskFromDatabase };