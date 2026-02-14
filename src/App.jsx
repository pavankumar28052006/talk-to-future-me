import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { checkAndSendPendingMessages } from './utils/messageChecker';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import WriteMessage from './pages/WriteMessage';

function App() {
    // Check for pending messages on app mount
    useEffect(() => {
        const checkMessages = async () => {
            try {
                const count = await checkAndSendPendingMessages();
            } catch (error) {
                console.error('Error checking messages:', error);
            }
        };

        // Check immediately on mount
        checkMessages();

        // Check periodically (every 5 minutes)
        const interval = setInterval(checkMessages, 5 * 60 * 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <AuthProvider>
            <Router>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Landing />} />
                        <Route path="/auth" element={<Auth />} />
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="/write"
                            element={
                                <ProtectedRoute>
                                    <WriteMessage />
                                </ProtectedRoute>
                            }
                        />
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </Layout>
            </Router>
        </AuthProvider>
    );
}

export default App;
