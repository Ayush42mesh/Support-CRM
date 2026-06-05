import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './Sidebar';
import Header from './Header';
import MeshBackground from './ui/MeshBackground';
import { LayoutDashboard, Ticket, PlusCircle, LogOut, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './ui/Logo';

const mobileNav = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Tickets', icon: Ticket, path: '/tickets' },
    { name: 'Submit', icon: PlusCircle, path: '/submit' },
];

const Layout = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { logout } = useAuth();

    return (
        <div className="flex h-screen overflow-hidden bg-surface dark:bg-dark-bg transition-colors duration-300">
            <MeshBackground />
            <Sidebar />

            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm z-40 md:hidden"
                            onClick={() => setMobileOpen(false)}
                        />
                        <motion.aside
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                            className="fixed left-0 top-0 bottom-0 w-[300px] glass-panel z-50 md:hidden flex flex-col"
                        >
                            <div className="p-5 flex items-center justify-between border-b border-border dark:border-dark-border">
                                <Logo />
                                <button type="button" onClick={() => setMobileOpen(false)} className="btn-ghost p-2">
                                    <X size={20} />
                                </button>
                            </div>
                            <nav className="flex-1 p-3 space-y-1">
                                {mobileNav.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `nav-item ${isActive ? 'nav-item-active' : ''}`
                                        }
                                    >
                                        <item.icon size={20} />
                                        {item.name}
                                    </NavLink>
                                ))}
                            </nav>
                            <div className="p-3 border-t border-border dark:border-dark-border">
                                <button
                                    type="button"
                                    onClick={logout}
                                    className="nav-item w-full text-status-open hover:bg-red-50 dark:hover:bg-red-950/30"
                                >
                                    <LogOut size={18} />
                                    Sign out
                                </button>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            <div className="flex-1 flex flex-col overflow-hidden min-w-0 relative">
                <Header onMenuClick={() => setMobileOpen(true)} />
                <main className="flex-1 overflow-auto relative">
                    <Outlet />
                </main>

                <nav className="md:hidden flex items-center justify-around border-t border-border dark:border-dark-border glass-panel py-2 px-2 z-10">
                    {mobileNav.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
                                    isActive
                                        ? 'text-primary dark:text-primary-300 scale-105'
                                        : 'text-content-secondary dark:text-dark-muted'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default Layout;
