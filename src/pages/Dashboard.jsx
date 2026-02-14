import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import MessageCard from '../components/MessageCard';

const Dashboard = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    useEffect(() => {
        fetchMessages();
    }, [currentUser]);

    const fetchMessages = async () => {
        if (!currentUser) return;

        try {
            const messagesRef = collection(db, 'messages');
            const q = query(messagesRef, where('userId', '==', currentUser.uid));
            const querySnapshot = await getDocs(q);

            const messagesData = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            // Sort by delivery date (most recent first)
            messagesData.sort((a, b) => {
                const dateA = a.deliveryDate?.toDate() || new Date();
                const dateB = b.deliveryDate?.toDate() || new Date();
                return dateB - dateA;
            });

            setMessages(messagesData);
        } catch (error) {
            console.error('Error fetching messages:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteMessage = async (messageId) => {
        if (!window.confirm('Are you sure you want to delete this message?')) {
            return;
        }

        try {
            await deleteDoc(doc(db, 'messages', messageId));
            setMessages(messages.filter(msg => msg.id !== messageId));
        } catch (error) {
            console.error('Error deleting message:', error);
            alert('Failed to delete message');
        }
    };

    const scheduledMessages = messages.filter(msg => !msg.delivered);
    const deliveredMessages = messages.filter(msg => msg.delivered);

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                        Your Dashboard
                    </h1>
                    <p className="text-xl text-gray-600">
                        Manage your messages to the future
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="card text-center">
                        <div className="text-4xl mb-2">📬</div>
                        <div className="text-3xl font-bold text-lavender-600">{scheduledMessages.length}</div>
                        <div className="text-gray-600">Scheduled</div>
                    </div>
                    <div className="card text-center">
                        <div className="text-4xl mb-2">✅</div>
                        <div className="text-3xl font-bold text-green-600">{deliveredMessages.length}</div>
                        <div className="text-gray-600">Delivered</div>
                    </div>
                    <div className="card text-center">
                        <div className="text-4xl mb-2">📝</div>
                        <div className="text-3xl font-bold text-sky-600">{messages.length}</div>
                        <div className="text-gray-600">Total</div>
                    </div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-lavender-200 border-t-lavender-600"></div>
                        <p className="mt-4 text-gray-600">Loading messages...</p>
                    </div>
                ) : messages.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-12">
                        <div className="text-6xl mb-4">✉️</div>
                        <h3 className="text-2xl font-semibold text-gray-700 mb-3">
                            No messages yet
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Start your journey by writing your first message to your future self
                        </p>
                        <Link to="/write" className="btn-primary">
                            Write Your First Message
                        </Link>
                    </div>
                ) : (
                    <>
                        {/* Scheduled Messages */}
                        {scheduledMessages.length > 0 && (
                            <div className="mb-12">
                                <h2 className="text-2xl font-display font-semibold mb-6 text-gray-800 flex items-center">
                                    <span className="mr-2">⏰</span>
                                    Scheduled Messages
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {scheduledMessages.map(message => (
                                        <MessageCard
                                            key={message.id}
                                            message={message}
                                            onDelete={handleDeleteMessage}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Delivered Messages */}
                        {deliveredMessages.length > 0 && (
                            <div>
                                <h2 className="text-2xl font-display font-semibold mb-6 text-gray-800 flex items-center">
                                    <span className="mr-2">✅</span>
                                    Delivered Messages
                                </h2>
                                <div className="grid md:grid-cols-2 gap-6">
                                    {deliveredMessages.map(message => (
                                        <MessageCard
                                            key={message.id}
                                            message={message}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Write Another Message CTA */}
                        <div className="text-center mt-12">
                            <Link to="/write" className="btn-primary">
                                Write Another Message
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
