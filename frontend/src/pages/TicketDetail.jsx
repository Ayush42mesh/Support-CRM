import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api';
import {
    ArrowLeft, User, Mail, MessageSquare, Send, FileText, Clock, Hash,
} from 'lucide-react';
import TicketStatusBadge, { TicketPriorityBadge } from '../components/TicketStatusBadge';
import toast from 'react-hot-toast';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ActivityTimeline from '../components/ui/ActivityTimeline';
import ConfirmModal from '../components/ui/ConfirmModal';

const TicketDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [ticket, setTicket] = useState(null);
    const [notes, setNotes] = useState([]);
    const [noteText, setNoteText] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [confirmClose, setConfirmClose] = useState(false);
    const [pendingStatus, setPendingStatus] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ticketRes, notesRes] = await Promise.all([
                    api.get(`/api/tickets/${id}`),
                    api.get(`/api/tickets/${id}/notes`),
                ]);
                setTicket(ticketRes.data);
                setNotes(notesRes.data);
            } catch {
                toast.error('Failed to load ticket');
                navigate('/tickets');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, navigate]);

    const timelineEvents = useMemo(() => {
        if (!ticket) return [];
        const events = [
            {
                id: 'created',
                type: 'created',
                title: 'Ticket created',
                description: `Submitted by ${ticket.customerName}`,
                time: new Date(ticket.createdAt).toLocaleString(),
                ts: new Date(ticket.createdAt).getTime(),
            },
        ];
        notes.forEach((note) => {
            events.push({
                id: note._id,
                type: 'note',
                title: `${note.user?.name || 'Agent'} added a note`,
                description: note.text,
                time: new Date(note.createdAt).toLocaleString(),
                ts: new Date(note.createdAt).getTime(),
            });
        });
        return events.sort((a, b) => b.ts - a.ts);
    }, [ticket, notes]);

    const applyStatus = async (newStatus) => {
        try {
            const { data } = await api.put(`/api/tickets/${id}`, { status: newStatus });
            setTicket(data);
            toast.success(`Status updated to ${newStatus}`);
        } catch {
            toast.error('Could not update status');
        }
    };

    const handleStatusChange = (newStatus) => {
        if (newStatus === 'Closed' && ticket.status !== 'Closed') {
            setPendingStatus(newStatus);
            setConfirmClose(true);
            return;
        }
        applyStatus(newStatus);
    };

    const handleAddNote = async (e) => {
        e.preventDefault();
        if (!noteText.trim()) return;
        setSubmitting(true);
        try {
            const { data } = await api.post(`/api/tickets/${id}/notes`, { text: noteText });
            const populated = data.user?.name ? data : { ...data, user: { name: 'Agent' } };
            setNotes([populated, ...notes]);
            setNoteText('');
            toast.success('Note added');
        } catch {
            toast.error('Could not add note');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <LoadingSpinner message="Loading ticket…" fullPage />;

    if (!ticket) return null;

    return (
        <PageTransition className="page-container pb-24 md:pb-8">
            <ConfirmModal
                open={confirmClose}
                title="Close this ticket?"
                message={`Mark ${ticket.ticketId} as closed? The customer may receive a resolution notification.`}
                confirmLabel="Close ticket"
                variant="danger"
                onCancel={() => { setConfirmClose(false); setPendingStatus(null); }}
                onConfirm={async () => {
                    await applyStatus(pendingStatus);
                    setConfirmClose(false);
                    setPendingStatus(null);
                }}
            />

            <StaggerContainer className="space-y-6">
                <StaggerItem className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                        type="button"
                        onClick={() => navigate('/tickets')}
                        className="btn-secondary p-2.5 w-fit"
                    >
                        <ArrowLeft size={18} />
                    </button>
                    <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-primary bg-primary-50 px-2.5 py-1 rounded-lg">
                                <Hash size={12} />
                                {ticket.ticketId}
                            </span>
                            <TicketStatusBadge status={ticket.status} />
                            <TicketPriorityBadge priority={ticket.priority} />
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-content-primary dark:text-dark-text">{ticket.subject}</h1>
                    </div>
                </StaggerItem>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <StaggerItem className="card-premium p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <FileText size={18} className="text-primary" />
                                <h2 className="font-bold text-content-primary">Issue description</h2>
                            </div>
                            <p className="text-content-secondary dark:text-dark-muted leading-relaxed whitespace-pre-wrap">
                                {ticket.description}
                            </p>
                            <div className="flex items-center gap-2 mt-5 pt-5 border-t border-border dark:border-dark-border text-xs text-content-secondary dark:text-dark-muted">
                                <Clock size={14} />
                                Created {new Date(ticket.createdAt).toLocaleString()}
                            </div>
                        </StaggerItem>

                        <StaggerItem className="card-premium p-6">
                            <h2 className="font-bold text-content-primary dark:text-dark-text flex items-center gap-2 mb-5">
                                <MessageSquare size={18} className="text-primary" />
                                Team notes
                            </h2>
                            <form onSubmit={handleAddNote} className="mb-6">
                                <textarea
                                    value={noteText}
                                    onChange={(e) => setNoteText(e.target.value)}
                                    placeholder="Write an internal note for your team…"
                                    rows={3}
                                    className="input-field mb-3 resize-none"
                                />
                                <motion.button
                                    type="submit"
                                    disabled={submitting || !noteText.trim()}
                                    whileTap={{ scale: 0.98 }}
                                    className="btn-primary text-sm"
                                >
                                    <Send size={16} />
                                    {submitting ? 'Saving…' : 'Add note'}
                                </motion.button>
                            </form>
                            <div className="space-y-3">
                                {notes.length === 0 ? (
                                    <p className="text-sm text-content-secondary dark:text-dark-muted text-center py-6 bg-surface dark:bg-dark-elevated rounded-xl">
                                        No notes yet — add the first update for your team.
                                    </p>
                                ) : (
                                    notes.map((note, i) => (
                                        <motion.div
                                            key={note._id}
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="p-4 rounded-xl bg-surface dark:bg-dark-elevated border border-border dark:border-dark-border"
                                        >
                                            <div className="flex items-center gap-2 mb-2">
                                                <div className="w-7 h-7 rounded-lg bg-primary-50 dark:bg-primary-500/20 text-primary dark:text-primary-300 text-xs font-bold flex items-center justify-center">
                                                    {(note.user?.name || 'A').charAt(0)}
                                                </div>
                                                <span className="text-sm font-semibold text-content-primary dark:text-dark-text">
                                                    {note.user?.name || 'Agent'}
                                                </span>
                                                <span className="text-xs text-content-secondary ml-auto">
                                                    {new Date(note.createdAt).toLocaleString()}
                                                </span>
                                            </div>
                                            <p className="text-sm text-content-secondary dark:text-dark-muted pl-9">{note.text}</p>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </StaggerItem>

                        <StaggerItem className="card-premium p-6">
                            <h2 className="font-bold text-content-primary dark:text-dark-text mb-5">Activity timeline</h2>
                            <ActivityTimeline events={timelineEvents} />
                        </StaggerItem>
                    </div>

                    <div className="space-y-5">
                        <StaggerItem className="card-premium p-5">
                            <h3 className="text-xs font-bold text-content-secondary dark:text-dark-muted uppercase tracking-wider mb-4">
                                Update status
                            </h3>
                            <select
                                value={ticket.status}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="input-field font-semibold text-content-primary"
                            >
                                <option value="Open">Open</option>
                                <option value="In Progress">In Progress</option>
                                <option value="Closed">Closed</option>
                            </select>
                        </StaggerItem>

                        <StaggerItem className="card-premium p-5">
                            <h3 className="text-xs font-bold text-content-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
                                <User size={14} />
                                Customer
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-[10px] font-semibold text-content-secondary uppercase">Name</p>
                                    <p className="text-sm font-semibold text-content-primary dark:text-dark-text mt-0.5">{ticket.customerName}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-semibold text-content-secondary uppercase">Email</p>
                                    <a
                                        href={`mailto:${ticket.customerEmail}`}
                                        className="text-sm text-primary dark:text-primary-300 hover:underline break-all mt-0.5 inline-flex items-center gap-1"
                                    >
                                        <Mail size={14} />
                                        {ticket.customerEmail}
                                    </a>
                                </div>
                            </div>
                        </StaggerItem>

                        <StaggerItem className="card p-5 bg-gradient-to-br from-primary-600 to-primary-700 text-white border-0 shadow-glow">
                            <p className="text-sm font-semibold opacity-90">Quick actions</p>
                            <Link
                                to="/tickets"
                                className="mt-3 block text-center text-sm font-medium py-2.5 rounded-xl bg-white/15 hover:bg-white/25 transition-colors"
                            >
                                Back to queue
                            </Link>
                        </StaggerItem>
                    </div>
                </div>
            </StaggerContainer>
        </PageTransition>
    );
};

export default TicketDetail;
