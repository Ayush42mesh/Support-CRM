import Ticket from '../models/Ticket.js';
import Note from '../models/Note.js';

// @desc    Get tickets
// @route   GET /api/tickets
// @access  Private
const getTickets = async (req, res) => {
    const { status, priority, search, page = 1, limit = 10 } = req.query;

    const query = {};

    if (status && status !== 'All') {
        query.status = status;
    }

    if (priority && priority !== 'All') {
        query.priority = priority;
    }

    if (search) {
        query.$or = [
            { ticketId: { $regex: search, $options: 'i' } },
            { customerName: { $regex: search, $options: 'i' } },
            { customerEmail: { $regex: search, $options: 'i' } },
            { subject: { $regex: search, $options: 'i' } },
        ];
    }

    const count = await Ticket.countDocuments(query);
    const tickets = await Ticket.find(query)
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

    res.status(200).json({
        tickets,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        totalTickets: count,
    });
};

// @desc    Get single ticket
// @route   GET /api/tickets/:id
// @access  Private
const getTicket = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
        res.status(404);
        throw new Error('Ticket not found');
    }

    res.status(200).json(ticket);
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Public
const createTicket = async (req, res) => {
    const { customerName, customerEmail, subject, description, priority } = req.body;

    if (!customerName || !customerEmail || !subject || !description) {
        res.status(400);
        throw new Error('Please add all required fields');
    }

    // Count existing tickets for ID generation
    const ticketCount = await Ticket.countDocuments();
    const ticketId = `TKT-${(ticketCount + 1).toString().padStart(3, '0')}`;

    const ticket = await Ticket.create({
        ticketId,
        customerName,
        customerEmail,
        subject,
        description,
        priority: priority || 'Medium',
        status: 'Open',
    });

    res.status(201).json(ticket);
};

// @desc    Update ticket
// @route   PUT /api/tickets/:id
// @access  Private
const updateTicket = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
        res.status(404);
        throw new Error('Ticket not found');
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedTicket);
};

// @desc    Delete ticket
// @route   DELETE /api/tickets/:id
// @access  Private
const deleteTicket = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
        res.status(404);
        throw new Error('Ticket not found');
    }

    await ticket.deleteOne();

    res.status(200).json({ success: true });
};

// @desc    Get ticket stats
// @route   GET /api/tickets/stats
// @access  Private
const getTicketStats = async (req, res) => {
    const total = await Ticket.countDocuments();
    const open = await Ticket.countDocuments({ status: 'Open' });
    const inProgress = await Ticket.countDocuments({ status: 'In Progress' });
    const closed = await Ticket.countDocuments({ status: 'Closed' });

    // Get status distribution for charts
    const statusStats = [
        { name: 'Open', value: open },
        { name: 'In Progress', value: inProgress },
        { name: 'Closed', value: closed },
    ];

    // Get priority distribution
    const low = await Ticket.countDocuments({ priority: 'Low' });
    const medium = await Ticket.countDocuments({ priority: 'Medium' });
    const high = await Ticket.countDocuments({ priority: 'High' });

    const priorityStats = [
        { name: 'Low', value: low },
        { name: 'Medium', value: medium },
        { name: 'High', value: high },
    ];

    res.status(200).json({
        total,
        open,
        inProgress,
        closed,
        statusStats,
        priorityStats
    });
};

export {
    getTickets,
    getTicket,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketStats,
};
