import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    };

    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="bg-white/80 backdrop-blur-sm border-b border-lavender-100 sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex justify-between items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <span className="text-2xl">✉️</span>
                            <span className="font-display font-bold text-xl gradient-text">
                                Talk to Future Me
                            </span>
                        </Link>

                        <div className="flex items-center space-x-4">
                            {currentUser ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        className="text-lavender-600 hover:text-lavender-700 font-medium transition-colors"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        to="/write"
                                        className="text-lavender-600 hover:text-lavender-700 font-medium transition-colors"
                                    >
                                        Write Message
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="px-4 py-2 text-sm bg-lavender-100 text-lavender-700 rounded-lg hover:bg-lavender-200 transition-colors"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link to="/auth" className="btn-primary">
                                    Get Started
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>{children}</main>

            {/* Footer */}
            <footer className="bg-white/60 backdrop-blur-sm border-t border-lavender-100 py-8 mt-20">
                <div className="max-w-6xl mx-auto px-4 text-center">
                    <p className="text-gray-600">
                        Made with 💜 for connecting with your future self
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
