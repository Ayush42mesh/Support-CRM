import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Loader2, ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import Logo from '../components/ui/Logo';
import MeshBackground from '../components/ui/MeshBackground';

const features = [
    { icon: Zap, text: 'Resolve tickets 2× faster' },
    { icon: Shield, text: 'Enterprise-grade security' },
    { icon: Sparkles, text: 'Real-time team collaboration' },
];

const Login = () => {
    const [email, setEmail] = useState('admin@test.com');
    const [password, setPassword] = useState('123456');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            toast.success('Welcome back to DeskFlow');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-surface dark:bg-dark-bg transition-colors duration-300 relative">
            <MeshBackground />
            <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="hidden lg:flex lg:w-[52%] relative overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white p-12 flex-col justify-between"
            >
                <div className="absolute inset-0 bg-grid-pattern opacity-[0.07] bg-grid" />
                <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary-400/30 rounded-full blur-2xl" />

                <div className="relative z-10">
                    <Logo className="[&_span]:text-white [&_span:last-child]:text-primary-200" />
                </div>

                <div className="relative z-10 max-w-lg">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl xl:text-5xl font-bold leading-[1.15] tracking-tight mb-6"
                    >
                        Customer support,{' '}
                        <span className="text-primary-200">reimagined</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg text-primary-100/90 leading-relaxed mb-10"
                    >
                        The modern CRM for teams who care about every customer conversation.
                    </motion.p>
                    <ul className="space-y-4">
                        {features.map((f, i) => (
                            <motion.li
                                key={f.text}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-3 text-primary-50"
                            >
                                <div className="p-2 rounded-lg bg-white/10 backdrop-blur-sm">
                                    <f.icon size={18} />
                                </div>
                                <span className="font-medium">{f.text}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <p className="relative z-10 text-sm text-primary-200/80">
                    Trusted by support teams worldwide
                </p>
            </motion.div>

            <div className="flex-1 flex items-center justify-center p-6 relative dark:bg-dark-bg/50">
                <div className="absolute inset-0 bg-gradient-radial dark:bg-gradient-radial-dark pointer-events-none opacity-80" />
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="w-full max-w-[420px] relative z-10"
                >
                    <div className="lg:hidden mb-8 flex justify-center">
                        <Logo size="lg" />
                    </div>

                    <div className="card-premium p-8 shadow-card-hover dark:shadow-dark-glow">
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-content-primary dark:text-dark-text">Welcome back</h1>
                            <p className="text-content-secondary dark:text-dark-muted text-sm mt-1">
                                Sign in to your agent workspace
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="label-field">Email address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-content-secondary" size={18} />
                                    <input
                                        id="email"
                                        type="email"
                                        className="input-field pl-11"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@company.com"
                                        required
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="password" className="label-field">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-content-secondary" size={18} />
                                    <input
                                        id="password"
                                        type="password"
                                        className="input-field pl-11"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <motion.button
                                type="submit"
                                disabled={loading}
                                whileHover={{ scale: loading ? 1 : 1.01 }}
                                whileTap={{ scale: loading ? 1 : 0.99 }}
                                className="w-full btn-primary py-3"
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={20} />
                                ) : (
                                    <>
                                        Continue to dashboard
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </motion.button>
                        </form>

                        <div className="mt-6 p-4 rounded-xl bg-primary-50/80 dark:bg-primary-500/10 border border-primary-100 dark:border-primary-500/25">
                            <p className="text-xs text-content-secondary dark:text-dark-muted leading-relaxed">
                                <span className="font-semibold text-primary dark:text-primary-300">Demo credentials:</span>{' '}
                                admin@test.com / 123456
                            </p>
                        </div>
                    </div>

                    <p className="text-center mt-6 text-sm text-content-secondary dark:text-dark-muted">
                        Need help?{' '}
                        <Link to="/submit" className="font-semibold text-primary dark:text-primary-300 hover:text-primary-700 dark:hover:text-primary-200 transition-colors">
                            Submit a ticket
                        </Link>{' '}
                        without signing in
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;
