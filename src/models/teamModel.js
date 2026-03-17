import { pool } from '../db/index.js';

export const getTeams = async () => {
    const result = await pool.query('SELECT * FROM teams');
    return result.rows;
};

export const getTeamById = async (id) => {
    const query = `
        SELECT teams.*, users.name AS creator_name, users.email AS creator_email
        FROM teams
        JOIN users ON teams.create_by = users.id
        WHERE teams.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
};

export const createTeam = async (name, created_by) => {
    const result = await pool.query(
        'INSERT INTO teams (name, created_by) VALUES ($1, $2) RETURNING *',
        [name, created_by]
    );
    return result.rows[0];
};

export const updateTeam = async (id, name, created_by) => {
    const result = await pool.query(
        'UPDATE teams SET name = $1, created_by = $2 WHERE id = $3 RETURNING *', 
        [name, created_by, id]
    );
    return result.rows[0];
};

export const deleteTeam = async (id) => {
    const result = await pool.query('DELETE FROM teams WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
};