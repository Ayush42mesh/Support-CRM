import { LayoutDashboard, Ticket, LogOut, PlusCircle, ChevronRight, Sparkles } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Logo from './ui/Logo';

const Sidebar = () => {
    const { logout, user } = useAuth();

    const menuItems = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { name: 'Tickets', icon: Ticket, path: '/tickets' },
    ];

    return (
        <aside className="hidden md:flex w-[272px] h-full flex-col shrink-0 glass-panel border-r border-border dark:border-dark-border relative z-20">
            <div className="absolute inset-0 bg-gradient-to-b from-primary-500/5 via-transparent to-violet-500/5 dark:from-primary-500/10 dark:to-violet-500/10 pointer-events-none" />

            <div className="relative p-5 border-b border-border dark:border-dark-border">
                <Logo size="md" />
            </div>

            <nav className="relative flex-1 p-3 space-y-1 overflow-y-auto">
                <p className="px-3 py-2 text-[10px] font-bold text-content-secondary dark:text-dark-muted uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles size={10} className="text-primary" />
                    Workspace
                </p>
                {menuItems.map((item) => (
                    <NavLink key={item.path} to={item.path} className="block relative">
                        {({ isActive }) => (
                            <>
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 rounded-xl bg-primary-50 dark:bg-primary-500/15 border border-primary-100 dark:border-primary-500/25 shadow-sm dark:shadow-dark-glow"
                                        transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                                    />
                                )}
                                <span
                                    className={`nav-item relative z-10 ${
                                        isActive ? 'text-primary dark:text-primary-300 font-semibold' : ''
                                    }`}
                                >
                                    <item.icon size={20} strokeWidth={isActive ? 2.25 : 2} />
                                    {item.name}
                                    {isActive && (
                                        <ChevronRight size={16} className="ml-auto text-primary/50 dark:text-primary-400" />
                                    )}
                                </span>
                            </>
                        )}
                    </NavLink>
                ))}

                <div className="pt-5 mt-5 border-t border-border dark:border-dark-border">
                    <p className="px-3 py-2 text-[10px] font-bold text-content-secondary dark:text-dark-muted uppercase tracking-widest">
                        Customer portal
                    </p>
                    <Link
                        to="/submit"
                        className="nav-item text-primary dark:text-primary-300 hover:bg-primary-50 dark:hover:bg-primary-500/10 group"
                    >
                        <div className="p-1 rounded-lg bg-primary-100 dark:bg-primary-500/20 group-hover:scale-110 transition-transform">
                            <PlusCircle size={16} />
                        </div>
                        Submit ticket
                    </Link>
                </div>
            </nav>

            <div className="relative p-3 border-t border-border dark:border-dark-border space-y-3">
                <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-surface/80 dark:bg-dark-elevated/80 border border-border/50 dark:border-dark-border">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 text-white flex items-center justify-center text-sm font-bold shadow-glow dark:shadow-dark-glow">
                        {user?.name?.charAt(0) || 'A'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-content-primary dark:text-dark-text truncate">
                            {user?.name}
                        </p>
                        <p className="text-xs text-content-secondary dark:text-dark-muted truncate">{user?.email}</p>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={logout}
                    className="nav-item w-full hover:text-status-open hover:bg-red-50 dark:hover:bg-red-950/25"
                >
                    <LogOut size={18} />
                    Sign out
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
