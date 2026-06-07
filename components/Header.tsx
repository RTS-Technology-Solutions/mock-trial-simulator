
import React from 'react';
import { APP_TITLE } from '../constants';
import { User } from '../types';
import { signOutUser } from '../services/authService';

interface HeaderProps {
  currentUser: User | null;
  onHelpClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentUser, onHelpClick }) => {
  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <header className="bg-slate-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between">
        <div className="flex items-center mb-2 sm:mb-0">
          <svg className="h-10 w-auto text-sky-500 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0012 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75z" />
          </svg>
          <h1 className="text-2xl font-bold text-white tracking-tight">{APP_TITLE}</h1>
        </div>
        <div className="flex items-center space-x-4">
          {currentUser && (
            <>
              <div className="flex items-center space-x-2">
                {currentUser.photoURL && (
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-full border-2 border-sky-500"
                  />
                )}
                <span className="text-sm text-slate-300" title={`Logged in as ${currentUser.email}`}>
                  {currentUser.name}
                </span>
              </div>
            </>
          )}
          <a 
            href="USER_GUIDE.md"
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
            title="Open the User Guide in a new tab"
          >
            User Guide
          </a>
          <button
            onClick={onHelpClick}
            className="text-sm text-sky-400 hover:text-sky-300 transition-colors"
            title="Get help or provide feedback"
          >
            Help & Support
          </button>
          {currentUser && (
            <button
              onClick={handleSignOut}
              className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded transition-colors"
              title="Sign out"
            >
              Sign Out
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
