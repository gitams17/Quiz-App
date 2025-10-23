import express from 'express';
import { registerUser, getUserScores } from '../controllers/userController.js';
const router = express.Router();

router.post('/register', registerUser);
router.get('/:id/scores', getUserScores);

export default router;
