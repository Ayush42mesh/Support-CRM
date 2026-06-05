import express from 'express';
import Ticket from '../models/Ticket.js';
import { protect } from '../middleware/authMiddleware.js';
import { json2csv } from 'json-2-csv';

const router = express.Router();

// @desc    Export tickets to CSV
// @route   GET /api/export/tickets
// @access  Private
router.get('/tickets', protect, async (req, res) => {
    try {
        const tickets = await Ticket.find({}).sort({ createdAt: -1 });

        // Clean data for CSV
        const cleanedTickets = tickets.map(t => ({
            ticketId: t.ticketId,
            customerName: t.customerName,
            customerEmail: t.customerEmail,
            subject: t.subject,
            status: t.status,
            priority: t.priority,
            createdAt: t.createdAt.toISOString()
        }));

        const csv = json2csv(cleanedTickets);

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=tickets.csv');
        res.status(200).send(csv);
    } catch (error) {
        res.status(500).json({ message: 'Error exporting CSV' });
    }
});

export default router;
