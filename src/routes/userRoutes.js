import Router from 'express';
import * as userController from '../controller/userController.js'
const router = Router();

router.get('/users', userController.getAll);
router.get('/users/:id', userController.getUserById);
router.post('/users', userController.newUser);
router.delete('/users/:id', userController.deleteUser);

export default router;