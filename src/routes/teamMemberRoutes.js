import { Router } from 'express';
import * as teamMemberController from '../controller/teamMemberController.js';

const router = Router();

router.get('/team-members/:team_id', teamMemberController.getTeamMembers);
router.post('/team-members', teamMemberController.addMember);
router.delete('/team-members/:team_id/:user_id', teamMemberController.removeMember);

export default router;