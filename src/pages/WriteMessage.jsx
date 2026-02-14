import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../context/AuthContext';

const WriteMessage = () => {
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [deliveryDate, setDeliveryDate] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const { currentUser } = useAuth();
    const navigate = useNavigate();

    // Get today's date in YYYY-MM-DD format for min date
    const today = new Date().toISOString().split('T')[0];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const messagesRef = collection(db, 'messages');

            await addDoc(messagesRef, {
                userId: currentUser.uid,
                email: currentUser.email,
                subject: subject,
                message: message,
                deliveryDate: Timestamp.fromDate(new Date(deliveryDate)),
                delivered: false,
                createdAt: Timestamp.now()
            });

            // Show success animation
            setSuccess(true);

            // Redirect after animation
            setTimeout(() => {
                navigate('/dashboard');
            }, 2500);
        } catch (error) {
            console.error('Error creating message:', error);
            alert('Failed to save message. Please try again.');
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="text-center animate-success">
                    <div className="text-8xl mb-6 animate-bounce-gentle">✨</div>
                    <h2 className="text-4xl font-display font-bold gradient-text mb-4">
                        Message Sent to the Future!
                    </h2>
                    <p className="text-xl text-gray-600 mb-2">
                        You've sent something beautiful to your future self
                    </p>
                    <p className="text-gray-500">
                        Redirecting to dashboard...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="text-6xl mb-4 animate-float">✍️</div>
                    <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-4">
                        Write to Future You
                    </h1>
                    <p className="text-xl text-gray-600">
                        What do you want to tell yourself in the future?
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="card animate-slide-up">
                    {/* Subject */}
                    <div className="mb-6">
                        <label htmlFor="subject" className="block text-lg font-medium text-gray-700 mb-3">
                            Subject
                        </label>
                        <input
                            id="subject"
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="input-field text-lg"
                            placeholder="Give your message a title..."
                            required
                        />
                    </div>

                    {/* Message */}
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-lg font-medium text-gray-700 mb-3">
                            Your Message
                        </label>
                        <textarea
                            id="message"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="input-field text-lg min-h-64 resize-y"
                            placeholder="Dear future me,&#10;&#10;I hope you're doing well..."
                            required
                            rows={12}
                        />
                        <p className="mt-2 text-sm text-gray-500">
                            Take your time. This message is for you. ✨
                        </p>
                    </div>

                    {/* Delivery Date */}
                    <div className="mb-8">
                        <label htmlFor="deliveryDate" className="block text-lg font-medium text-gray-700 mb-3">
                            When should this arrive?
                        </label>
                        <input
                            id="deliveryDate"
                            type="date"
                            value={deliveryDate}
                            onChange={(e) => setDeliveryDate(e.target.value)}
                            className="input-field text-lg"
                            min={today}
                            required
                        />
                        <p className="mt-2 text-sm text-gray-500">
                            Choose a date in the future to receive this message via email
                        </p>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Sending to the future...' : 'Send to Future Me'}
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="px-6 py-3 text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                {/* Inspirational Quote */}
                <div className="mt-12 text-center">
                    <p className="text-lg text-gray-600 italic">
                        "The future belongs to those who believe in the beauty of their dreams."
                    </p>
                    <p className="text-sm text-gray-500 mt-2">— Eleanor Roosevelt</p>
                </div>
            </div>
        </div>
    );
};

export default WriteMessage;
