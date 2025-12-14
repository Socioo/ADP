# Associated Design Practice - Website

A modern, responsive coming soon page for Associated Design Practice, a Nigerian architecture firm based in Abuja. Built with React, TypeScript, and Firebase.

## 🏗️ Features

- **Modern Design**: Clean, professional architecture-focused design
- **Email Subscription**: Collect email addresses for launch notifications
- **Firebase Integration**: Real-time data storage with Firestore
- **Form Validation**: Email validation and duplicate checking
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices
- **Construction Gallery**: Showcase of construction-themed imagery
- **Social Media Integration**: Links to Facebook, Instagram, LinkedIn, and X
- **Loading States**: Smooth animations and user feedback

## 🚀 Tech Stack

- **React 19.2.0** - UI framework
- **TypeScript** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **Firebase/Firestore** - Backend database
- **CSS3** - Styling with animations and responsive design
- **Google Fonts** - Montserrat font family

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Firebase account

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ADP
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up Firebase**

   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database
   - Copy your Firebase configuration

4. **Configure environment variables**
```bash
cp .env.sample .env
```

Edit `.env` and add your Firebase credentials:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

5. **Set up Firestore Rules**

In Firebase Console → Firestore Database → Rules, add:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /subscribers/{document} {
      allow create;
    }
  }
}
```

## 🎯 Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🎨 Customization

### Colors
The design uses colors from the company logo:
- Primary Blue: `#1e88c7`
- Darker Blue: `#1a5c8a`
- Text Gray: `#4a5568`

Update these in `src/App.css` to match your branding.

### Content
Edit `src/App.tsx` to update:
- Page title and description
- Social media links
- Contact email
- Location information

### Images
Place your images in the `public/` directory:
- Logo: `public/logo.png`
- Construction images: `public/assets/`

## 🔒 Security

- Environment variables are used for Firebase config
- `.env` is gitignored to prevent credential exposure
- Firestore rules restrict writes to subscriber collection only
- Email validation prevents invalid submissions
- Duplicate checking prevents spam

## 📊 Firebase Data Structure

Subscribers are stored in Firestore with this structure:
```typescript
{
  email: string,              // Lowercase email address
  subscribedAt: timestamp,    // Server timestamp
  status: 'active'           // Subscription status
}
```

## 📱 Responsive Breakpoints

- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 360px - 767px

## 📧 Contact

For inquiries about Associated Design Practice:
- Email: info@adp.ng
- Location: Abuja, Nigeria

## 📄 License

© 2025 Associated Design Practice. All rights reserved.
