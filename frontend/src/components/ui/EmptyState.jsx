import { motion } from 'framer-motion';
import { Inbox } from 'lucide-react';

const EmptyState = ({
    icon: Icon = Inbox,
    title = 'Nothing here yet',
    description = 'Try adjusting your filters or create something new.',
    action,
}) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-20 px-6 text-center"
    >
        <div className="relative mb-6">
            <div className="absolute inset-0 bg-primary-400/20 dark:bg-primary-500/30 rounded-3xl blur-xl scale-150" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-50 to-violet-50 dark:from-primary-500/20 dark:to-violet-500/20 border border-primary-100 dark:border-primary-500/30 flex items-center justify-center">
                <Icon className="text-primary dark:text-primary-300" size={32} strokeWidth={1.5} />
            </div>
        </div>
        <h3 className="text-xl font-bold text-content-primary dark:text-dark-text mb-2">{title}</h3>
        <p className="text-sm text-content-secondary dark:text-dark-muted max-w-sm mb-8 leading-relaxed">{description}</p>
        {action}
    </motion.div>
);

export default EmptyState;
