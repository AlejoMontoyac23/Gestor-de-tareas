import * as taskModel from '../models/taskModel.js';

export const getAllTasks = async (req,res,next) =>{
    try{
        const get_tasks = await taskModel.getTasks();
        res.status(200).json(get_tasks);
    }catch(error){
        next(error)
    }
}
export const getTaskById = async (req,res,next) =>{
    try{
        const get_task_id = await taskModel.getTaskById();
        res.status(200).json(get_task_id);
    }catch(error){
        next(error)
    }
}

export const createTask = async (req, res, next) => {
    try {
        const { title, description, status, assigned_to, team_id } = req.body;
        const newTask = await taskModel.createTask(title, description, status, assigned_to, team_id);
        res.status(201).json(newTask);
    } catch (error) {
        next(error)
    }
}

export const updateTask = async (req,res,next) => {
    try{
        const { id } = req.params;
        const {title, description, status, assigned_to, team_id} = req.body;
        const updateTask = await taskModel.updateTask(title, description, status, assigned_to, team_id)
        res.status(200).json(updateTask)
    }catch(error){
        next(error)
    }
}
export const deleteTask = async(id) =>{
    try{
        const { id } = req.params;
        const result = await taskModel.deleteTask(id);
        res.status(200).json(result)
    }catch(error){
        next(error)
    }
}
