import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/api';
import {
    Send, User, Mail, MessageSquare, Tag, Loader2, CheckCircle2, ArrowLeft, Copy, Check,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import MeshBackground from '../components/ui/MeshBackground';

const validate = (data) => {
    const errors = {};
    if (!data.customerName.trim()) errors.customerName = 'Name is required';
    if (!data.customerEmail.trim()) {
        errors.customerEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.customerEmail)) {
        errors.customerEmail = 'Enter a valid email';
    }
    if (!data.subject.trim()) errors.subject = 'Subject is required';
    if (!data.description.trim()) errors.description = 'Description is required';
    else if (data.description.trim().length < 20) {
        errors.description = 'Please provide at least 20 characters';
    }
    return errors;
};

const CreateTicket = () => {
    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        subject: '',
        description: '',
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [ticketId, setTicketId] = useState(null);
    const [copied, setCopied] = useState(false);

    const handleChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validate(formData);
        if (Object.keys(validationErrors).length) {
            setErrors(validationErrors);
            toast.error('Please fix the form errors');
            return;
        }
        setLoading(true);
        try {
            const { data } = await api.post('/api/tickets', formData);
            setTicketId(data.ticketId);
            toast.success('Ticket submitted successfully!');
        } catch {
            toast.error('Submission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const copyId = () => {
        navigator.clipboard.writeText(ticketId);
        setCopied(true);
        toast.success('Copied to clipboard');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-surface dark:bg-dark-bg relative overflow-hidden transition-colors duration-300">
            <MeshBackground />

            <header className="relative border-b border-border dark:border-dark-border glass-panel sticky top-0 z-10">
                <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Logo />
                    <Link to="/login" className="btn-ghost text-sm">
                        <ArrowLeft size={16} />
                        Agent login
                    </Link>
                </div>
            </header>

            <main className="relative max-w-2xl mx-auto px-4 py-10 sm:py-14">
                <AnimatePresence mode="wait">
                    {ticketId ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="card-premium p-10 text-center shadow-card-hover dark:shadow-dark-glow"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: 'spring', delay: 0.1 }}
                                className="w-20 h-20 bg-green-50 text-status-closed rounded-2xl flex items-center justify-center mx-auto mb-6"
                            >
                                <CheckCircle2 size={40} strokeWidth={2} />
                            </motion.div>
                            <h1 className="text-2xl font-bold text-content-primary dark:text-dark-text mb-2">You&apos;re all set!</h1>
                            <p className="text-content-secondary dark:text-dark-muted mb-6">Save your ticket reference number</p>
                            <div className="inline-flex items-center gap-2 px-5 py-3 bg-primary-50 dark:bg-primary-500/15 rounded-xl border border-primary-100 dark:border-primary-500/30 mb-8">
                                <span className="text-2xl font-bold text-primary dark:text-primary-300 font-mono">{ticketId}</span>
                                <button
                                    type="button"
                                    onClick={copyId}
                                    className="p-2 rounded-lg hover:bg-primary-100 text-primary transition-colors"
                                >
                                    {copied ? <Check size={18} /> : <Copy size={18} />}
                                </button>
                            </div>
                            <p className="text-sm text-content-secondary mb-8 max-w-sm mx-auto">
                                We&apos;ll email updates to <strong className="text-content-primary">{formData.customerEmail}</strong>
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setTicketId(null);
                                    setFormData({ customerName: '', customerEmail: '', subject: '', description: '' });
                                }}
                                className="btn-primary"
                            >
                                Submit another request
                            </button>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                        >
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-content-primary dark:text-dark-text tracking-tight">
                                    How can we help?
                                </h1>
                                <p className="text-content-secondary dark:text-dark-muted mt-2">
                                    Our team typically responds within 24 hours
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} className="card-premium p-6 sm:p-8 space-y-5 shadow-card-hover dark:shadow-dark-glow">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <Field
                                        label="Full name"
                                        icon={User}
                                        error={errors.customerName}
                                        input={
                                            <input
                                                className={`input-field pl-11 ${errors.customerName ? 'input-field-error' : ''}`}
                                                placeholder="Jane Doe"
                                                value={formData.customerName}
                                                onChange={(e) => handleChange('customerName', e.target.value)}
                                            />
                                        }
                                    />
                                    <Field
                                        label="Email"
                                        icon={Mail}
                                        error={errors.customerEmail}
                                        input={
                                            <input
                                                type="email"
                                                className={`input-field pl-11 ${errors.customerEmail ? 'input-field-error' : ''}`}
                                                placeholder="jane@company.com"
                                                value={formData.customerEmail}
                                                onChange={(e) => handleChange('customerEmail', e.target.value)}
                                            />
                                        }
                                    />
                                </div>
                                <Field
                                    label="Subject"
                                    icon={Tag}
                                    error={errors.subject}
                                    input={
                                        <input
                                            className={`input-field pl-11 ${errors.subject ? 'input-field-error' : ''}`}
                                            placeholder="Brief summary of your issue"
                                            value={formData.subject}
                                            onChange={(e) => handleChange('subject', e.target.value)}
                                        />
                                    }
                                />
                                <Field
                                    label="Description"
                                    icon={MessageSquare}
                                    multiline
                                    error={errors.description}
                                    input={
                                        <textarea
                                            rows={5}
                                            className={`input-field pl-11 resize-none ${errors.description ? 'input-field-error' : ''}`}
                                            placeholder="Tell us what happened, steps to reproduce, and what you expected…"
                                            value={formData.description}
                                            onChange={(e) => handleChange('description', e.target.value)}
                                        />
                                    }
                                />
                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileHover={{ scale: loading ? 1 : 1.01 }}
                                    whileTap={{ scale: loading ? 1 : 0.99 }}
                                    className="w-full btn-primary py-3.5"
                                >
                                    {loading ? (
                                        <Loader2 className="animate-spin" size={22} />
                                    ) : (
                                        <>
                                            Submit ticket
                                            <Send size={18} />
                                        </>
                                    )}
                                </motion.button>
                            </form>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

const Field = ({ label, icon: Icon, error, input, multiline }) => (
    <div>
        <label className="label-field">{label}</label>
        <div className="relative">
            <Icon
                className={`absolute left-3.5 text-content-secondary pointer-events-none ${
                    multiline ? 'top-3.5' : 'top-1/2 -translate-y-1/2'
                }`}
                size={18}
            />
            {input}
        </div>
        {error && (
            <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-status-open mt-1.5 font-medium"
            >
                {error}
            </motion.p>
        )}
    </div>
);

export default CreateTicket;
