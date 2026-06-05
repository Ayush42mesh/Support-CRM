import mongoose from 'mongoose';

const noteSchema = mongoose.Schema(
    {
        ticket: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Ticket',
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        text: {
            type: String,
            required: [true, 'Please add some text'],
        },
        isInternal: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Note = mongoose.model('Note', noteSchema);
export default Note;
