import { pool } from '../db/index.js';

export const getTasks = async () => {
    const result = await pool.query('SELECT * FROM tasks');
    return result.rows;
};

export const getTaskById = async (id) => {
    const query = `
        SELECT tasks.*, users.name AS user_name, users.email AS user_email
        FROM tasks
        JOIN users ON tasks.assigned_to = users.id
        WHERE tasks.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
};

export const createTask = async (title, description, status, assigned_to, team_id) => {
    const result = await pool.query(
        'INSERT INTO tasks (title, description, status, assigned_to, team_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [title, description, status, assigned_to, team_id]
    );
    return result.rows[0];
};

export const updateTask = async (id, title, description, status, assigned_to, team_id) => {

    const result = await pool.query(
        'UPDATE tasks SET title = $1, description = $2, status = $3, assigned_to = $4, team_id = $5 WHERE id = $6 RETURNING *', 
        [title, description, status, assigned_to, team_id, id]
    );
    return result.rows[0];
};

export const deleteTask = async (id) => {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};
