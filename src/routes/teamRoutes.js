import { Router } from 'express';
import * as teamController from '../controller/teamController.js';

const router = Router();

router.get('/team', teamController.getTeams);
router.get('/team/:id', teamController.getTeamById);
router.post('/team', teamController.createTeam);
router.put('/team/:id', teamController.updateTeam);
router.delete('/team/:id', teamController.deleteTeam);

export default router;