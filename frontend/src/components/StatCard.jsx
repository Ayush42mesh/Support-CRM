import { motion } from 'framer-motion';

const colorMap = {
    indigo: {
        icon: 'bg-primary-50 text-primary dark:bg-primary-500/20 dark:text-primary-300',
        glow: 'group-hover:shadow-glow dark:group-hover:shadow-dark-glow',
        ring: 'ring-primary/10 dark:ring-primary-500/20',
    },
    red: {
        icon: 'bg-red-50 text-status-open dark:bg-red-500/15 dark:text-red-400',
        glow: 'group-hover:shadow-[0_8px_30px_-8px_rgba(239,68,68,0.35)]',
        ring: 'ring-red-500/10',
    },
    amber: {
        icon: 'bg-amber-50 text-status-progress dark:bg-amber-500/15 dark:text-amber-400',
        glow: 'group-hover:shadow-[0_8px_30px_-8px_rgba(245,158,11,0.35)]',
        ring: 'ring-amber-500/10',
    },
    green: {
        icon: 'bg-green-50 text-status-closed dark:bg-green-500/15 dark:text-green-400',
        glow: 'group-hover:shadow-[0_8px_30px_-8px_rgba(34,197,94,0.35)]',
        ring: 'ring-green-500/10',
    },
};

const StatCard = ({ title, value, icon: Icon, color = 'indigo', index = 0 }) => {
    const c = colorMap[color] || colorMap.indigo;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className={`card-premium p-6 group cursor-default ring-1 ring-transparent hover:ring-inset ${c.ring} ${c.glow}`}
        >
            <div className="flex items-start justify-between mb-5">
                <div className={`p-3.5 rounded-2xl ${c.icon} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                    <Icon size={22} strokeWidth={2} />
                </div>
                <div className="w-2 h-2 rounded-full bg-primary/30 dark:bg-primary-400/40 animate-pulse" />
            </div>
            <p className="text-sm font-medium text-content-secondary dark:text-dark-muted">{title}</p>
            <p className="text-3xl xl:text-4xl font-bold text-content-primary dark:text-dark-text mt-1 tracking-tight tabular-nums">
                {value ?? '—'}
            </p>
        </motion.div>
    );
};

export default StatCard;
