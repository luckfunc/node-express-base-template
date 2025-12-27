import { Router } from 'express';
import { createExample, listExamples } from '../controllers/example.controller';

const router = Router();

router.get('/', listExamples);
router.post('/', createExample);

export default router;
