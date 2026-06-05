import { Plus, Search, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Logo from './ui/Logo';

const titles = {
    '/dashboard': { title: 'Dashboard', subtitle: 'Overview of your support operations' },
    '/tickets': { title: 'Tickets', subtitle: 'Manage and resolve customer requests' },
};

const Header = ({ onMenuClick }) => {
    const { user } = useAuth();
    const { pathname } = useLocation();

    const isDetail = pathname.startsWith('/tickets/') && pathname !== '/tickets';
    const meta = isDetail
        ? { title: 'Ticket details', subtitle: 'View and update support case' }
        : titles[pathname] || { title: 'DeskFlow', subtitle: 'Customer Support CRM' };

    return (
        <header className="h-[72px] glass-panel border-b border-border dark:border-dark-border flex items-center justify-between px-4 sm:px-6 shrink-0 sticky top-0 z-30">
            <div className="flex items-center gap-3 sm:gap-4">
                <button
                    type="button"
                    onClick={onMenuClick}
                    className="md:hidden btn-ghost p-2"
                    aria-label="Menu"
                >
                    <Menu size={22} />
                </button>
                <div className="md:hidden">
                    <Logo size="sm" />
                </div>
                <motion.div
                    key={pathname}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hidden sm:block"
                >
                    <h1 className="text-lg font-bold text-content-primary dark:text-dark-text leading-tight">
                        {meta.title}
                    </h1>
                    <p className="text-xs text-content-secondary dark:text-dark-muted">{meta.subtitle}</p>
                </motion.div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
                <div className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl border border-border dark:border-dark-border bg-surface/80 dark:bg-dark-elevated/80 w-52">
                    <Search size={15} className="text-content-secondary dark:text-dark-muted shrink-0" />
                    <span className="text-xs text-content-secondary dark:text-dark-muted">Search tickets…</span>
                </div>

                <Link to="/submit" className="btn-primary text-sm py-2 px-4 hidden sm:inline-flex">
                    <Plus size={16} />
                    New ticket
                </Link>

                <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-border dark:border-dark-border">
                    <div className="text-right">
                        <p className="text-sm font-semibold text-content-primary dark:text-dark-text leading-tight">
                            {user?.name}
                        </p>
                        <p className="text-[10px] text-content-secondary dark:text-dark-muted font-medium">Agent</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-500 text-white font-bold text-sm flex items-center justify-center shadow-glow dark:shadow-dark-glow ring-2 ring-white dark:ring-dark-card">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
