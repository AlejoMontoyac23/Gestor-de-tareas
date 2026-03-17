import Router from 'express';
import * as taskController from '../controller/taskController.js'
const router = Router();

router.get('/task', taskController.getAllTasks);
router.get('/task/:id', taskController.getTaskById);
router.post('/task', taskController.createTask);
router.delete('/task/:id',taskController.deleteTask);

export default router;