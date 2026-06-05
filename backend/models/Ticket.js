import mongoose from 'mongoose';

const ticketSchema = mongoose.Schema(
    {
        ticketId: {
            type: String,
            required: true,
            unique: true,
        },
        customerName: {
            type: String,
            required: [true, 'Please add a customer name'],
        },
        customerEmail: {
            type: String,
            required: [true, 'Please add a customer email'],
        },
        subject: {
            type: String,
            required: [true, 'Please add a subject'],
        },
        description: {
            type: String,
            required: [true, 'Please add a description'],
        },
        status: {
            type: String,
            enum: ['Open', 'In Progress', 'Closed'],
            default: 'Open',
        },
        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High'],
            default: 'Medium',
        },
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    },
    {
        timestamps: true,
    }
);

const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket;
