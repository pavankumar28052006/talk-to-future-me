import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

const MessageCard = ({ message, onDelete }) => {
    const [timeRemaining, setTimeRemaining] = useState('');

    useEffect(() => {
        const updateTimeRemaining = () => {
            if (message.deliveryDate && message.deliveryDate.toDate) {
                const deliveryDate = message.deliveryDate.toDate();
                const now = new Date();

                if (deliveryDate > now) {
                    setTimeRemaining(formatDistanceToNow(deliveryDate, { addSuffix: true }));
                } else {
                    setTimeRemaining('Ready to deliver');
                }
            }
        };

        updateTimeRemaining();
        const interval = setInterval(updateTimeRemaining, 60000); // Update every minute

        return () => clearInterval(interval);
    }, [message.deliveryDate]);

    return (
        <div className="card animate-slide-up">
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-gray-800">{message.subject}</h3>
                {message.delivered ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        ✓ Delivered
                    </span>
                ) : (
                    <span className="px-3 py-1 bg-lavender-100 text-lavender-700 rounded-full text-sm font-medium">
                        ⏰ Scheduled
                    </span>
                )}
            </div>

            <p className="text-gray-600 mb-4 line-clamp-3">{message.message}</p>

            <div className="flex justify-between items-center pt-4 border-t border-lavender-100">
                <div className="text-sm text-gray-500">
                    {message.delivered ? (
                        <span>Delivered {message.deliveredAt?.toDate().toLocaleDateString()}</span>
                    ) : (
                        <span className="font-medium text-lavender-600">
                            {timeRemaining}
                        </span>
                    )}
                </div>

                {!message.delivered && onDelete && (
                    <button
                        onClick={() => onDelete(message.id)}
                        className="text-sm text-red-500 hover:text-red-700 transition-colors"
                    >
                        Delete
                    </button>
                )}
            </div>
        </div>
    );
};

export default MessageCard;
