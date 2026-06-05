import express from 'express';
import {
    getTickets,
    getTicket,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketStats,
} from '../controllers/ticketController.js';
import { protect } from '../middleware/authMiddleware.js';
import noteRoutes from './noteRoutes.js';

const router = express.Router();

// Re-route into note router
router.use('/:ticketId/notes', noteRoutes);

router.get('/stats', protect, getTicketStats);

router.route('/')
    .get(protect, getTickets)
    .post(createTicket); // Public creation

router.route('/:id')
    .get(protect, getTicket)
    .put(protect, updateTicket)
    .delete(protect, deleteTicket);

export default router;
