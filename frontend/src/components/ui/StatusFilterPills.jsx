import { motion } from 'framer-motion';

const FILTERS = [
    { value: 'All', label: 'All', dot: null },
    { value: 'Open', label: 'Open', dot: 'bg-status-open shadow-[0_0_6px_rgba(239,68,68,0.8)]' },
    { value: 'In Progress', label: 'In Progress', dot: 'bg-status-progress shadow-[0_0_6px_rgba(245,158,11,0.8)]' },
    { value: 'Closed', label: 'Closed', dot: 'bg-status-closed shadow-[0_0_6px_rgba(34,197,94,0.8)]' },
];

const StatusFilterPills = ({ value, onChange }) => (
    <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
            const active = value === f.value;
            return (
                <motion.button
                    key={f.value}
                    type="button"
                    onClick={() => onChange(f.value)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                        active
                            ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-glow dark:shadow-dark-glow'
                            : 'bg-white dark:bg-dark-elevated text-content-secondary dark:text-dark-muted border border-border dark:border-dark-border hover:border-primary-300 dark:hover:border-primary-500/40'
                    }`}
                >
                    {f.dot && (
                        <span className={`status-dot ${f.dot} ${active ? 'ring-2 ring-white/40' : ''}`} />
                    )}
                    {f.label}
                </motion.button>
            );
        })}
    </div>
);

export default StatusFilterPills;
