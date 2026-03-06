import { useAuth } from '../context/AuthContext';
import './AccountSettings.css';

const AccountSettings = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <div className="account-settings-container">
      <div className="account-settings-content">
        <h1>Account Settings</h1>
        
        <div className="profile-section">
          <div className="profile-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" 
              alt="Profile" 
              className="profile-image"
            />
            <div className="verified-badge">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="10" fill="#7c3aed"/>
                <path d="M6 10L8.5 12.5L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          
          <div className="profile-info">
            <h2>{user.fullName}</h2>
            <p className="profile-email">{user.email}</p>
          </div>
        </div>
        
        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, 
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore 
          Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
    </div>
  );
};

export default AccountSettings;
