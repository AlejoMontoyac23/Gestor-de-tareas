import * as teamModel from '../models/teamModel.js';

export const getTeams = async (req, res, next) => {
    try {
        const teams = await teamModel.getTeams();
        res.status(200).json(teams);
    } catch (error) {
        next(error);
    }
};

export const getTeamById = async (req, res, next) => {
   try {
        const { id } = req.params; 
        const team = await teamModel.getTeamById(id); 
        
        if (!team) return res.status(404).json({ message: "Equipo no encontrado" });
        
        res.status(200).json(team);
   } catch (error) {
        next(error);
   }
};

export const createTeam = async (req, res, next) => {
    try {
        const { name, created_by } = req.body; 
        const newTeam = await teamModel.createTeam(name, created_by);

        res.status(201).json(newTeam);
    } catch (error) {
        next(error);
    }
};

export const deleteTeam = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedTeam = await teamModel.deleteTeam(id);
        
        if (!deletedTeam) return res.status(404).json({ message: "Equipo no encontrado para eliminar" });
        
        res.status(200).json(deletedTeam);
    } catch (error) {
        next(error);
    }
};

export const updateTeam = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, create_by } = req.body;
        
        const updatedTeam = await teamModel.updateTeam(id, name, create_by);
        
        if (!updatedTeam) return res.status(404).json({ message: "Equipo no encontrado para actualizar" });

        res.status(200).json(updatedTeam);
    } catch (error) {
        next(error);
    }
}