import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import emailjs, { emailJSConfig } from '../config/emailjs';

/**
 * Checks for messages that are due for delivery and sends them via EmailJS
 */
export const checkAndSendPendingMessages = async () => {
    try {
        const messagesRef = collection(db, 'messages');
        const currentDate = new Date();

        // Query for messages where deliveryDate <= current date and delivered == false
        const q = query(
            messagesRef,
            where('delivered', '==', false),
            where('deliveryDate', '<=', currentDate)
        );

        const querySnapshot = await getDocs(q);



        // Process each pending message
        for (const docSnapshot of querySnapshot.docs) {
            const messageData = docSnapshot.data();

            try {
                // Send email using EmailJS
                const emailParams = {
                    to_email: messageData.email,
                    to_name: messageData.email.split('@')[0], // Use email username as name
                    subject: messageData.subject,
                    message: messageData.message,
                    delivery_date: messageData.deliveryDate.toDate().toLocaleDateString()
                };

                await emailjs.send(
                    emailJSConfig.serviceId,
                    emailJSConfig.templateId,
                    emailParams
                );



                // Update the message as delivered
                const messageRef = doc(db, 'messages', docSnapshot.id);
                await updateDoc(messageRef, {
                    delivered: true,
                    deliveredAt: new Date()
                });


            } catch (error) {
                console.error(`Error sending message ${docSnapshot.id}:`, error);
            }
        }

        return querySnapshot.size;
    } catch (error) {
        console.error('Error checking pending messages:', error);
        return 0;
    }
};
