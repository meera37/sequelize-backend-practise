import express from 'express';
import {
listReports,
getReport,
createReport,
updateReport,
deleteReport,
dashboardSummary,
} from '../controllers/reportController.js';
import { authenticate } from '../middleware/auth.js';


const router = express.Router();


router.get('/', listReports);
router.get('/dashboard', dashboardSummary);
router.get('/:id', getReport);
router.post('/', authenticate, createReport);
router.put('/:id', authenticate, updateReport);
router.delete('/:id', authenticate, deleteReport);


export default router;


