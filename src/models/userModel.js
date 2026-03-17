import { pool } from '../db/index.js';

export const getUsers = async () => {
    const result = await pool.query('SELECT * FROM users');
    return result.rows;
};

export const getUserById = async (id) => {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0];
};

export const create_user = async (name, email, password) => {
    const result = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *',[name, email, password]);
    return result.rows[0];
};

export const deleteUser = async (id) => {
    const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};

export const updateUser = async (id,name,email,password) =>{
    const result = await pool.query('UPDATE users SET id = $1, name = $2, email = $3, password = $4 RETURNING *', [id,name,email,password])
    return result.rows[0];
}