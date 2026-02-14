# Talk to Future Me ✉️

A beautiful, emotional web application that allows users to write messages to their future selves and receive them via email on a chosen date.

## ✨ Features

- 🔐 **User Authentication** - Secure email/password authentication using Firebase
- ✍️ **Write Messages** - Craft meaningful messages to your future self
- 📅 **Schedule Delivery** - Choose any future date to receive your message
- 📧 **Email Delivery** - Messages automatically sent to your inbox via EmailJS
- 📊 **Dashboard** - View all scheduled and delivered messages
- ⏱️ **Countdown Timer** - See how long until each message is delivered
- 🗑️ **Delete Messages** - Remove scheduled messages if needed
- 🎨 **Beautiful UI** - Minimal design with soft lavender and sky blue colors
- 📱 **Fully Responsive** - Works seamlessly on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- EmailJS account

### Installation

1. **Clone or download the project**

```bash
cd "Talk To Future Me"
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up Firebase**

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable **Authentication** → Email/Password sign-in method
   - Create a **Firestore Database** (start in test mode for development)
   - Go to Project Settings → General → Your apps
   - Copy your Firebase configuration

4. **Set up EmailJS**

   - Go to [EmailJS](https://www.emailjs.com/)
   - Create an account and add an email service (e.g., Gmail)
   - Create an email template with the following template variables:
     - `{{to_email}}` - Recipient email
     - `{{to_name}}` - Recipient name
     - `{{subject}}` - Message subject
     - `{{message}}` - Message content
     - `{{delivery_date}}` - Delivery date
   - Get your Public Key, Service ID, and Template ID

5. **Configure environment variables**

   Create a `.env` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# EmailJS Configuration
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
```

6. **Run the development server**

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 📁 Project Structure

```
Talk To Future Me/
├── public/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          # Main layout with nav and footer
│   │   ├── MessageCard.jsx     # Message display card
│   │   └── ProtectedRoute.jsx  # Route protection wrapper
│   ├── config/
│   │   ├── firebase.js         # Firebase configuration
│   │   └── emailjs.js          # EmailJS configuration
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── pages/
│   │   ├── Landing.jsx         # Landing page
│   │   ├── Auth.jsx            # Login/Register page
│   │   ├── Dashboard.jsx       # User dashboard
│   │   └── WriteMessage.jsx    # Message composition page
│   ├── utils/
│   │   └── messageChecker.js   # Email delivery checker
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Global styles
├── .env.example                # Environment variables template
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎨 EmailJS Template Example

Create a template in EmailJS with this structure:

**Subject:** `{{subject}}`

**Body:**
```
Hello {{to_name}},

You have a message from your past self!

---

Subject: {{subject}}

{{message}}

---

This message was scheduled for delivery on {{delivery_date}}.

Best regards,
Talk to Future Me
```

## 🔒 Firestore Security Rules

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /messages/{messageId} {
      allow read, write: if request.auth != null && 
                         request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 📦 Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel project settings
5. Deploy!

Vercel will automatically use the build command defined in `package.json`.

## 🔧 How It Works

1. **User Authentication**: Users sign up/login using Firebase Authentication
2. **Message Creation**: Users write a message and select a future delivery date
3. **Storage**: Messages are stored in Firestore with delivery metadata
4. **Delivery Check**: On app load, the app queries Firestore for messages where:
   - `deliveryDate <= currentDate`
   - `delivered == false`
5. **Email Sending**: Matching messages are sent via EmailJS
6. **Status Update**: Messages are marked as `delivered: true` in Firestore

## 💡 Future Enhancements

- Push notifications for message delivery
- Rich text editor for messages
- Image/attachment support
- Multiple delivery reminders
- Recurring messages
- Share messages with friends
- Backend cron job for more reliable delivery

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Email**: EmailJS
- **Utilities**: date-fns for date formatting

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork this project and make it your own! Contributions are welcome.

---

**Built with ❤️ for connecting with your future self**
