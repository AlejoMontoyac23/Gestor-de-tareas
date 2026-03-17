import * as userModel from '../models/userModel.js';
import bcrypt from 'bcrypt'


export const getAll = async (req, res, next) => {
    try {
        const users = await userModel.getUsers();
        res.status(200).json(users);
    } catch (error) {
        next(error);
    }
};

export const getUserById = async (req, res, next) => {
   try {
        const { id } = req.params; 
        const user = await userModel.getUserById(id);
        if (!user) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json(user);
   } catch (error) {
        next(error);
   }
};

export const newUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await userModel.create_user(name, email, hashedPassword);

        res.status(201).json(newUser);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(400).json({ message: 'El email ya está registrado.' });
        }
        next(error);
    }
};


export const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedUser = await userModel.deleteUser(id);
        
        if (!deletedUser) return res.status(404).json({ message: "Usuario no encontrado para eliminar" });
        
        res.status(200).json(deletedUser);
    } catch (error) {
        next(error);
    }
};

export const updateUser = async (req,res,next) =>{
    try{
        const {id,name,email,password} = req.params;
        const updateUser = await userModel.updateUser(id,name,email,password);
        res.status(200).json(updateUser);
    }catch(error){
        next(error)
    }
}