import { motion } from 'framer-motion';

const statusConfig = {
    Open: {
        bg: 'bg-red-50 dark:bg-red-500/15',
        text: 'text-red-700 dark:text-red-400',
        border: 'border-red-200/80 dark:border-red-500/30',
        dot: 'bg-status-open shadow-[0_0_8px_rgba(239,68,68,0.6)]',
    },
    'In Progress': {
        bg: 'bg-amber-50 dark:bg-amber-500/15',
        text: 'text-amber-700 dark:text-amber-400',
        border: 'border-amber-200/80 dark:border-amber-500/30',
        dot: 'bg-status-progress shadow-[0_0_8px_rgba(245,158,11,0.6)]',
    },
    Closed: {
        bg: 'bg-green-50 dark:bg-green-500/15',
        text: 'text-green-700 dark:text-green-400',
        border: 'border-green-200/80 dark:border-green-500/30',
        dot: 'bg-status-closed shadow-[0_0_8px_rgba(34,197,94,0.6)]',
    },
};

const TicketStatusBadge = ({ status, size = 'md' }) => {
    const config = statusConfig[status] || statusConfig.Open;
    const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

    return (
        <motion.span
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`inline-flex items-center gap-1.5 rounded-full font-semibold border backdrop-blur-sm ${config.bg} ${config.text} ${config.border} ${sizeClass}`}
        >
            <span className={`status-dot ${config.dot}`} />
            {status}
        </motion.span>
    );
};

export const TicketPriorityBadge = ({ priority }) => {
    const styles = {
        Low: 'bg-slate-100 text-content-secondary border-slate-200 dark:bg-slate-800 dark:text-dark-muted dark:border-slate-700',
        Medium: 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30',
        High: 'bg-red-50 text-red-700 border-red-100 dark:bg-red-500/15 dark:text-red-400 dark:border-red-500/30',
    };

    return (
        <span
            className={`inline-flex px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider font-bold border ${
                styles[priority] || styles.Medium
            }`}
        >
            {priority}
        </span>
    );
};

export default TicketStatusBadge;
