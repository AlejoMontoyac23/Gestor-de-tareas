import * as teamMemberModel from '../models/teamMemberModel.js';

export const getTeamMembers = async (req, res, next) => {
    try {
        const { team_id } = req.params;
        const members = await teamMemberModel.getTeamMembers(team_id);
        res.status(200).json(members);
    } catch (error) {
        next(error);
    }
};

export const addMember = async (req, res, next) => {
    try {
        const { user_id, team_id } = req.body;
        const newMember = await teamMemberModel.addMember(user_id, team_id);
        res.status(201).json({ message: "Usuario añadido al equipo con éxito", data: newMember });
    } catch (error) {
        next(error);
    }
};

export const removeMember = async (req, res, next) => {
    try {        const { team_id, user_id } = req.params;
        const deletedMember = await teamMemberModel.removeMember(user_id, team_id);   
        res.status(200).json({ message: "Usuario removido del equipo", data: deletedMember });
    } catch (error) {
        next(error);
    }
};