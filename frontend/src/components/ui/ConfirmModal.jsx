import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

const ConfirmModal = ({
    open,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'default',
    onConfirm,
    onCancel,
    loading = false,
}) => (
    <AnimatePresence>
        {open && (
            <>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-slate-900/50 dark:bg-black/70 backdrop-blur-md z-50"
                    onClick={onCancel}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
                >
                    <div className="card-premium p-6 shadow-card-hover dark:shadow-dark-glow mx-4">
                        <div className="flex items-start justify-between mb-4">
                            <div
                                className={`p-2.5 rounded-xl ${
                                    variant === 'danger'
                                        ? 'bg-red-50 text-status-open dark:bg-red-500/15 dark:text-red-400'
                                        : 'bg-primary-50 text-primary dark:bg-primary-500/20 dark:text-primary-300'
                                }`}
                            >
                                <AlertTriangle size={22} />
                            </div>
                            <button
                                type="button"
                                onClick={onCancel}
                                className="btn-ghost p-1.5"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <h3 className="text-lg font-bold text-content-primary dark:text-dark-text mb-2">{title}</h3>
                        <p className="text-sm text-content-secondary dark:text-dark-muted mb-6 leading-relaxed">{message}</p>
                        <div className="flex gap-3 justify-end">
                            <button type="button" onClick={onCancel} className="btn-secondary" disabled={loading}>
                                {cancelLabel}
                            </button>
                            <button
                                type="button"
                                onClick={onConfirm}
                                disabled={loading}
                                className={
                                    variant === 'danger'
                                        ? 'inline-flex items-center justify-center gap-2 bg-status-open text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-red-600 transition-colors disabled:opacity-50 shadow-lg shadow-red-500/25'
                                        : 'btn-primary'
                                }
                            >
                                {loading ? 'Please wait…' : confirmLabel}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </>
        )}
    </AnimatePresence>
);

export default ConfirmModal;
