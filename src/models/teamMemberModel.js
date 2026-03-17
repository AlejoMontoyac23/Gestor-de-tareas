import { pool } from '../db/index.js';

export const getTeamMembers = async (team_id) => {
    const query = `
        SELECT users.id, users.name, users.email
        FROM team_members
        JOIN users ON team_members.user_id = users.id
        WHERE team_members.team_id = $1
    `;
    const result = await pool.query(query, [team_id]);
    return result.rows; 
};

export const addMember = async (user_id, team_id) => {
    const result = await pool.query(
        'INSERT INTO team_members (user_id, team_id) VALUES ($1, $2) RETURNING *',
        [user_id, team_id]
    );
    return result.rows[0];
};


export const removeMember = async (user_id, team_id) => {
    const result = await pool.query(
        'DELETE FROM team_members WHERE user_id = $1 AND team_id = $2 RETURNING *',
        [user_id, team_id]
    );
    return result.rows[0];
};