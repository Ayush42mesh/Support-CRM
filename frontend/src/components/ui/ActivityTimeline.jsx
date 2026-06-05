import { motion } from 'framer-motion';
import { Circle, MessageSquare, Ticket, RefreshCw } from 'lucide-react';

const iconMap = {
    created: Ticket,
    note: MessageSquare,
    status: RefreshCw,
};

const ActivityTimeline = ({ events = [] }) => {
    if (!events.length) {
        return (
            <p className="text-sm text-content-secondary dark:text-dark-muted py-4 text-center">
                No activity recorded yet.
            </p>
        );
    }

    return (
        <div className="relative pl-2">
            <div className="absolute left-[11px] top-3 bottom-3 w-px bg-border dark:bg-dark-border" />
            <div className="space-y-6">
                {events.map((event, index) => {
                    const Icon = iconMap[event.type] || Circle;
                    return (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.08 }}
                            className="relative flex gap-4 pl-8"
                        >
                            <div className="absolute left-0 w-6 h-6 rounded-full bg-white dark:bg-dark-card border-2 border-primary-200 dark:border-primary-500/40 flex items-center justify-center z-10 shadow-sm">
                                <Icon size={12} className="text-primary dark:text-primary-300" />
                            </div>
                            <div className="flex-1 min-w-0 pb-1">
                                <p className="text-sm font-medium text-content-primary dark:text-dark-text">{event.title}</p>
                                {event.description && (
                                    <p className="text-sm text-content-secondary dark:text-dark-muted mt-0.5">{event.description}</p>
                                )}
                                <p className="text-xs text-content-secondary/80 dark:text-dark-muted/80 mt-1.5">
                                    {event.time}
                                </p>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default ActivityTimeline;
