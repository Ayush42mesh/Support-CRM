import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/api';
import { Search, Eye, Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import TicketStatusBadge, { TicketPriorityBadge } from '../components/TicketStatusBadge';
import toast from 'react-hot-toast';
import PageTransition from '../components/ui/PageTransition';
import StatusFilterPills from '../components/ui/StatusFilterPills';
import EmptyState from '../components/ui/EmptyState';
import LoadingSpinner from '../components/ui/LoadingSpinner';

const Tickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('All');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalTickets, setTotalTickets] = useState(0);

    const fetchTickets = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/api/tickets', {
                params: { search, status: status === 'All' ? undefined : status, page },
            });
            setTickets(data.tickets || []);
            setTotalPages(Math.max(data.totalPages || 1, 1));
            setTotalTickets(data.totalTickets ?? data.tickets?.length ?? 0);
        } catch {
            toast.error('Could not load tickets');
            setTickets([]);
        } finally {
            setLoading(false);
        }
    }, [search, status, page]);

    useEffect(() => {
        const timer = setTimeout(fetchTickets, 300);
        return () => clearTimeout(timer);
    }, [fetchTickets]);

    return (
        <PageTransition className="page-container space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-content-primary dark:text-dark-text sm:hidden">All tickets</h2>
                    <p className="text-sm text-content-secondary dark:text-dark-muted">
                        {totalTickets} ticket{totalTickets !== 1 ? 's' : ''} in queue
                    </p>
                </div>
                <Link to="/submit" className="btn-primary text-sm w-fit">
                    <Plus size={16} />
                    Create ticket
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium p-4 sm:p-5 space-y-4"
            >
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-content-secondary" size={18} />
                    <input
                        type="text"
                        placeholder="Search ID, customer, email, subject…"
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                        className="input-field pl-11 py-3 bg-surface dark:bg-dark-elevated border-transparent focus:bg-white dark:focus:bg-dark-card"
                    />
                </div>
                <StatusFilterPills value={status} onChange={(v) => { setStatus(v); setPage(1); }} />
            </motion.div>

            <div className="card-premium overflow-hidden">
                {loading ? (
                    <LoadingSpinner message="Fetching tickets…" />
                ) : tickets.length === 0 ? (
                    <EmptyState
                        title="No tickets found"
                        description="Try a different search or filter, or create a new support request."
                        action={
                            <Link to="/submit" className="btn-primary text-sm">
                                <Plus size={16} />
                                Create ticket
                            </Link>
                        }
                    />
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-surface dark:bg-dark-elevated/50 border-b border-border dark:border-dark-border">
                                        {['Ticket', 'Customer', 'Subject', 'Priority', 'Status', 'Created', ''].map((h) => (
                                            <th
                                                key={h || 'action'}
                                                className="px-5 py-4 text-left text-[11px] font-bold text-content-secondary dark:text-dark-muted uppercase tracking-wider"
                                            >
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border dark:divide-dark-border">
                                    <AnimatePresence mode="popLayout">
                                        {tickets.map((ticket, index) => (
                                            <motion.tr
                                                key={ticket._id}
                                                layout
                                                initial={{ opacity: 0, y: 6 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ delay: index * 0.03, duration: 0.25 }}
                                                className="group hover:bg-primary-50/50 dark:hover:bg-primary-500/10 transition-colors"
                                            >
                                                <td className="px-5 py-4">
                                                    <span className="text-sm font-bold text-primary dark:text-primary-300 font-mono">
                                                        {ticket.ticketId}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-500/20 text-primary dark:text-primary-300 text-xs font-bold flex items-center justify-center shrink-0">
                                                            {ticket.customerName?.charAt(0)}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p className="text-sm font-semibold text-content-primary dark:text-dark-text truncate">
                                                                {ticket.customerName}
                                                            </p>
                                                            <p className="text-xs text-content-secondary truncate">
                                                                {ticket.customerEmail}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 max-w-[200px]">
                                                    <p className="text-sm text-content-primary dark:text-dark-text line-clamp-1">{ticket.subject}</p>
                                                </td>
                                                <td className="px-5 py-4">
                                                    <TicketPriorityBadge priority={ticket.priority} />
                                                </td>
                                                <td className="px-5 py-4">
                                                    <TicketStatusBadge status={ticket.status} size="sm" />
                                                </td>
                                                <td className="px-5 py-4">
                                                    <div className="flex items-center gap-1.5 text-xs text-content-secondary whitespace-nowrap">
                                                        <Calendar size={13} />
                                                        {new Date(ticket.createdAt).toLocaleDateString(undefined, {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric',
                                                        })}
                                                    </div>
                                                </td>
                                                <td className="px-5 py-4 text-right">
                                                    <Link
                                                        to={`/tickets/${ticket._id}`}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-content-secondary dark:text-dark-muted bg-surface dark:bg-dark-elevated border border-border dark:border-dark-border opacity-0 group-hover:opacity-100 hover:text-primary dark:hover:text-primary-300 hover:border-primary-200 dark:hover:border-primary-500/40 hover:bg-primary-50 dark:hover:bg-primary-500/15 transition-all"
                                                    >
                                                        <Eye size={14} />
                                                        View
                                                    </Link>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </AnimatePresence>
                                </tbody>
                            </table>
                        </div>

                        <div className="px-5 py-4 border-t border-border dark:border-dark-border flex flex-col sm:flex-row items-center justify-between gap-3 bg-surface/50 dark:bg-dark-elevated/30">
                            <p className="text-xs text-content-secondary dark:text-dark-muted font-medium">
                                Page <span className="text-content-primary dark:text-dark-text font-semibold">{page}</span> of{' '}
                                <span className="text-content-primary dark:text-dark-text font-semibold">{totalPages}</span>
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    disabled={page === 1}
                                    onClick={() => setPage((p) => p - 1)}
                                    className="btn-secondary py-2 px-3 disabled:opacity-40"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    type="button"
                                    disabled={page >= totalPages}
                                    onClick={() => setPage((p) => p + 1)}
                                    className="btn-secondary py-2 px-3 disabled:opacity-40"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </PageTransition>
    );
};

export default Tickets;
