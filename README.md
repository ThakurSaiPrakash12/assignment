# PopX - React Authentication Application

A modern, fully functional React application with complete authentication flow, built based on PopX mobile app UI design specifications.

##  Features

- ✨ **Welcome/Landing Page** - Introduction with call-to-action buttons
- 🔐 **User Authentication** - Complete signup and login functionality
- 📝 **Form Validation** - Client-side validation for all inputs
- 💾 **Data Persistence** - LocalStorage integration for user data
- 🔒 **Protected Routes** - Secure access to profile pages
- ⚙️ **Account Settings** - User profile display with authenticated data
- 🎨 **Pixel-Perfect Design** - Mobile-first responsive interface
- 🚀 **Fast Performance** - Built with Vite for optimal speed

## 🛠️ Tech Stack

- **React 19** - Latest React with modern hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **React Router DOM** - Client-side routing
- **Context API** - Global state management
- **LocalStorage** - Data persistence
- **CSS3** - Modern styling with custom properties

## 📁 Project Structure

```
vite-project/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.tsx      # Route protection wrapper
│   ├── context/
│   │   └── AuthContext.tsx         # Authentication context & logic
│   ├── pages/
│   │   ├── Welcome.tsx             # Landing page
│   │   ├── Login.tsx               # User login
│   │   ├── CreateAccount.tsx       # User registration
│   │   └── AccountSettings.tsx     # User profile
│   ├── App.tsx                     # Main app with routing
│   ├── main.tsx                    # App entry point
│   └── index.css                   # Global styles
├── public/
├── index.html
└── package.json
```

## 🚦 Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone <your-repository-url>
cd vite-project
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## 📱 Pages & Routes

### 1. Welcome Page (`/`)
- Landing page with introduction
- "Create Account" button → navigates to signup
- "Already Registered? Login" button → navigates to login

### 2. Signup Page (`/signup` or `/create-account`)
- Form fields:
  - Full Name (required)
  - Phone Number (required, validated)
  - Email Address (required, validated)
  - Password (required, min 6 characters)
  - Company Name (optional)
  - Are you an Agency? (Yes/No radio buttons)
- Validates all inputs before submission
- Saves user data to localStorage
- Redirects to profile page after successful signup

### 3. Login Page (`/login`)
- Form fields:
  - Email Address
  - Password
- Validates credentials against stored user data
- Shows error message for invalid credentials
- Redirects to profile page after successful login

### 4. Account Settings Page (`/profile` or `/account-settings`)
- **Protected Route** - Requires authentication
- Displays user information:
  - Profile avatar
  - User full name
  - User email address
  - Description text
- Redirects to login if not authenticated

## 🔐 Authentication Flow

The app uses **React Context API** for state management:

### AuthContext Functions:

1. **signup(userData)** 
   - Saves user to localStorage
   - Sets authentication state
   - Returns void

2. **login(email, password)**
   - Validates credentials
   - Sets authentication state
   - Returns boolean (success/failure)

3. **logout()**
   - Clears authentication state
   - Removes user from localStorage

### Data Persistence:

- User data stored in localStorage key: `popx_user`
- Current session stored in: `currentUser`
- Automatically restores session on page reload

## 🎨 UI Design Specifications

The application follows a mobile-first approach with:

- **Container Width**: Max 375px (mobile app simulation)
- **Responsive Design**: Centered on larger screens
- **Color Scheme**:
  - Primary: Purple gradient (`#7c3aed` to `#a855f7`)
  - Secondary: Light purple (`#e9d5ff`)
  - Background: Light gray (`#f5f5f5`)
  - Text: Dark gray (`#2c2c2c`)
- **Border Radius**: Rounded corners (8-12px)
- **Shadows**: Subtle elevation effects

## ✅ Form Validation

### Signup Form:
- Full Name: Required, non-empty
- Phone Number: Required, 10 digits
- Email: Required, valid email format
- Password: Required, minimum 6 characters
- Real-time error messages displayed

### Login Form:
- Credential validation against stored data
- Error banner for invalid login attempts

## 🚀 Deployment

### Deploy to Vercel:

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify:

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## 📦 Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^6.x",
  "vite": "^7.3.1",
  "typescript": "^5.9.3"
}
```

## 🧪 Testing the Application

### Test Signup Flow:
1. Navigate to `/` (Welcome page)
2. Click "Create Account"
3. Fill in all required fields
4. Click "Create Account" button
5. Should redirect to profile page

### Test Login Flow:
1. After signup, refresh the page
2. Navigate to `/login`
3. Enter the email and password you created
4. Click "Login"
5. Should redirect to profile page

### Test Protected Routes:
1. Open browser in incognito mode
2. Navigate directly to `/profile`
3. Should automatically redirect to `/login`

### Test Data Persistence:
1. Sign up with credentials
2. Close browser completely
3. Reopen and navigate to site
4. Should still be logged in (session persisted)

## 📝 Code Quality

- ✅ TypeScript for type safety
- ✅ Clean component architecture
- ✅ Reusable Context API pattern
- ✅ Protected routes implementation
- ✅ Form validation
- ✅ Error handling
- ✅ Responsive design
- ✅ Production-ready build

## 🎯 Design Compliance

This application is built to match the PopX mobile app design from Adobe XD:
- Pixel-perfect layout implementation
- Exact color schemes and gradients
- Typography matching design specs
- Proper spacing and alignment
- Mobile app simulation on web

## 📄 License

MIT

## 👤 Author

Created as part of PopX frontend assignment

---

**Note**: This is a client-side only application. User data is stored in browser localStorage. For production use, implement proper backend authentication with secure password hashing and database storage.
