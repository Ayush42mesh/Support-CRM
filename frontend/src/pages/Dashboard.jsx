import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../lib/api';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from 'recharts';
import { Ticket, Clock, CheckCircle2, AlertCircle, ArrowRight, Activity, TrendingUp, Zap } from 'lucide-react';
import StatCard from '../components/StatCard';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';
import PageTransition, { StaggerContainer, StaggerItem } from '../components/ui/PageTransition';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import TicketStatusBadge from '../components/TicketStatusBadge';

const chartTooltipStyle = (isDark) => ({
    borderRadius: 12,
    border: isDark ? '1px solid #334155' : '1px solid #E2E8F0',
    boxShadow: isDark ? '0 8px 32px rgb(0 0 0 / 0.4)' : '0 10px 40px -10px rgb(79 70 229 / 0.15)',
    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
    color: isDark ? '#F1F5F9' : '#1E293B',
});

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [recentTickets, setRecentTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const { resolvedTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    useEffect(() => {
        const load = async () => {
            try {
                const [statsRes, ticketsRes] = await Promise.all([
                    api.get('/api/tickets/stats'),
                    api.get('/api/tickets', { params: { page: 1, limit: 5 } }),
                ]);
                setStats(statsRes.data);
                setRecentTickets(ticketsRes.data.tickets || []);
            } catch {
                toast.error('Failed to load dashboard');
                setStats({ total: 0, open: 0, inProgress: 0, closed: 0, statusStats: [], priorityStats: [] });
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    if (loading) return <LoadingSpinner message="Loading dashboard…" fullPage />;

    const firstName = user?.name?.split(' ')[0] || 'there';
    const chartData = stats?.statusStats || [];
    const tickColor = isDark ? '#94A3B8' : '#64748B';
    const gridColor = isDark ? '#334155' : '#E2E8F0';

    return (
        <PageTransition className="page-container space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="hero-gradient p-6 sm:p-8 text-white"
            >
                <div className="absolute inset-0 bg-grid-pattern opacity-10 bg-grid" />
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold mb-4">
                            <Zap size={14} />
                            Good {getGreeting()}, {firstName}
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                            Your support command center
                        </h1>
                        <p className="text-primary-100 text-sm max-w-md">
                            {stats?.open || 0} open tickets need attention · {stats?.total || 0} total volume
                        </p>
                    </div>
                    <Link
                        to="/tickets"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary font-semibold text-sm shadow-lg hover:scale-105 transition-transform w-fit"
                    >
                        View queue
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                <StatCard title="Total tickets" value={stats?.total} icon={Ticket} color="indigo" index={0} />
                <StatCard title="Open tickets" value={stats?.open} icon={AlertCircle} color="red" index={1} />
                <StatCard title="In progress" value={stats?.inProgress} icon={Clock} color="amber" index={2} />
                <StatCard title="Closed tickets" value={stats?.closed} icon={CheckCircle2} color="green" index={3} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="lg:col-span-2 card-premium p-6"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 rounded-xl bg-primary-50 dark:bg-primary-500/20 text-primary dark:text-primary-300">
                            <TrendingUp size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-content-primary dark:text-dark-text">Ticket analytics</h3>
                            <p className="text-xs text-content-secondary dark:text-dark-muted">Distribution by status</p>
                        </div>
                    </div>
                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#4F46E5" stopOpacity={isDark ? 0.4 : 0.3} />
                                        <stop offset="100%" stopColor="#4F46E5" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} allowDecimals={false} />
                                <Tooltip contentStyle={chartTooltipStyle(isDark)} />
                                <Area type="monotone" dataKey="value" stroke="#6366F1" strokeWidth={2.5} fill="url(#areaGrad)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-border dark:border-dark-border">
                        {chartData.map((item) => (
                            <div key={item.name} className="text-center p-3 rounded-xl bg-surface dark:bg-dark-elevated/80">
                                <p className="text-2xl font-bold text-content-primary dark:text-dark-text">{item.value}</p>
                                <p className="text-xs text-content-secondary dark:text-dark-muted font-medium">{item.name}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="card-premium p-6 flex flex-col"
                >
                    <div className="flex items-center gap-3 mb-5">
                        <div className="p-2 rounded-xl bg-violet-50 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400">
                            <Activity size={18} />
                        </div>
                        <div>
                            <h3 className="font-bold text-content-primary dark:text-dark-text">Recent activity</h3>
                            <p className="text-xs text-content-secondary dark:text-dark-muted">Latest tickets</p>
                        </div>
                    </div>
                    <div className="flex-1 space-y-2 overflow-auto max-h-[320px]">
                        {recentTickets.length === 0 ? (
                            <p className="text-sm text-content-secondary dark:text-dark-muted text-center py-8">No recent tickets</p>
                        ) : (
                            recentTickets.map((t, i) => (
                                <motion.div
                                    key={t._id}
                                    initial={{ opacity: 0, x: 8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.35 + i * 0.06 }}
                                >
                                    <Link
                                        to={`/tickets/${t._id}`}
                                        className="block p-3 rounded-xl border border-border dark:border-dark-border hover:border-primary-300 dark:hover:border-primary-500/40 hover:bg-primary-50/50 dark:hover:bg-primary-500/10 transition-all group"
                                    >
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <span className="text-xs font-bold text-primary dark:text-primary-300 font-mono">{t.ticketId}</span>
                                            <TicketStatusBadge status={t.status} size="sm" />
                                        </div>
                                        <p className="text-sm font-medium text-content-primary dark:text-dark-text line-clamp-1 group-hover:text-primary dark:group-hover:text-primary-300 transition-colors">
                                            {t.subject}
                                        </p>
                                        <p className="text-xs text-content-secondary dark:text-dark-muted mt-1">{t.customerName}</p>
                                    </Link>
                                </motion.div>
                            ))
                        )}
                    </div>
                    <Link
                        to="/tickets"
                        className="mt-4 text-center text-sm font-semibold text-primary dark:text-primary-300 hover:underline py-2"
                    >
                        View full queue →
                    </Link>
                </motion.div>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="card-premium p-6">
                <h3 className="font-bold text-content-primary dark:text-dark-text mb-4">Status breakdown</h3>
                <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData} barSize={52}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} allowDecimals={false} />
                            <Tooltip contentStyle={chartTooltipStyle(isDark)} />
                            <Bar dataKey="value" fill="#4F46E5" radius={[10, 10, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>
        </PageTransition>
    );
};

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'morning';
    if (h < 17) return 'afternoon';
    return 'evening';
}

export default Dashboard;
