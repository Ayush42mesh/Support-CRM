import Note from '../models/Note.js';

// @desc    Get notes for a ticket
// @route   GET /api/tickets/:ticketId/notes
// @access  Private
const getNotes = async (req, res) => {
    const notes = await Note.find({ ticket: req.params.ticketId })
        .populate('user', 'name')
        .sort({ createdAt: -1 });

    res.status(200).json(notes);
};

// @desc    Create ticket note
// @route   POST /api/tickets/:ticketId/notes
// @access  Private
const addNote = async (req, res) => {
    const { text, isInternal } = req.body;

    if (!text) {
        res.status(400);
        throw new Error('Please add a note');
    }

    const note = await Note.create({
        text,
        isInternal: isInternal !== undefined ? isInternal : true,
        ticket: req.params.ticketId,
        user: req.user._id,
    });

    const populated = await Note.findById(note._id).populate('user', 'name');
    res.status(201).json(populated);
};

export { getNotes, addNote };
