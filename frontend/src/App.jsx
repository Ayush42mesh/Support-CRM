import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tickets from './pages/Tickets';
import TicketDetail from './pages/TicketDetail';
import CreateTicket from './pages/CreateTicket';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import GuestRoute from './components/GuestRoute';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';

function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Toaster
                    position="top-right"
                    gutter={12}
                    containerStyle={{ top: 80 }}
                    toastOptions={{
                        duration: 4000,
                        className:
                            '!rounded-xl !shadow-card-hover !border !text-sm !font-medium !backdrop-blur-xl !bg-white/95 dark:!bg-dark-card/95 !border-border dark:!border-dark-border !text-content-primary dark:!text-dark-text',
                        success: {
                            iconTheme: { primary: '#4F46E5', secondary: '#fff' },
                        },
                        error: {
                            iconTheme: { primary: '#EF4444', secondary: '#fff' },
                        },
                    }}
                />
                <Router>
                    <Routes>
                        <Route path="/submit" element={<CreateTicket />} />

                        <Route element={<GuestRoute />}>
                            <Route path="/login" element={<Login />} />
                        </Route>

                        <Route element={<ProtectedRoute />}>
                            <Route element={<Layout />}>
                                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                                <Route path="/dashboard" element={<Dashboard />} />
                                <Route path="/tickets" element={<Tickets />} />
                                <Route path="/tickets/:id" element={<TicketDetail />} />
                            </Route>
                        </Route>

                        <Route path="*" element={<Navigate to="/dashboard" replace />} />
                    </Routes>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
