import emailjs from '@emailjs/browser';

// EmailJS configuration
export const emailJSConfig = {
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID
};

// Initialize EmailJS
if (emailJSConfig.publicKey) {
    emailjs.init(emailJSConfig.publicKey);
}

export default emailjs;
