import React, { useState } from 'react';
import { ModalType } from '../types'; // ModalType will now only have HELP

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  modalType: ModalType.HELP; // Explicitly only HELP type
  userEmail: string;
  userName: string;
  supportEmail: string;
}

const SupportModal: React.FC<SupportModalProps> = ({ 
  isOpen, 
  onClose, 
  // modalType, // No longer needed as it's always HELP
  userEmail, 
  userName,
  supportEmail 
}) => {
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState(userEmail);

  if (!isOpen) return null;

  // const isHelpModal = modalType === ModalType.HELP; // Always true now
  const title = "Help & Support Request";
  const defaultSubject = `Legal Mock Trial Simulator - Help Request from ${userName}`;
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `User: ${userName}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoLink = `mailto:${supportEmail}?subject=${encodeURIComponent(defaultSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    onClose();
  };

  return (
    <div 
        className="fixed inset-0 bg-slate-800 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-in-out"
        aria-labelledby="support-modal-title"
        role="dialog"
        aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 sm:p-8 transform transition-all duration-300 ease-in-out scale-100">
        <div className="flex justify-between items-center mb-6">
          <h2 id="support-modal-title" className="text-xl font-semibold text-slate-800">{title}</h2>
          <button 
            onClick={onClose} 
            className="text-slate-400 hover:text-slate-600"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="userEmail" className="block text-sm font-medium text-slate-700">
              Your Email
            </label>
            <input
              type="email"
              id="userEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm py-2 px-3"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700">
              How can we help you?
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-sky-500 focus:ring-sky-500 sm:text-sm py-2 px-3"
              placeholder="Describe your issue or question..."
            />
          </div>
          <div className="pt-2 flex flex-col sm:flex-row-reverse gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto justify-center rounded-md bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition duration-150"
            >
              Send Request
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto justify-center rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50 transition duration-150"
            >
              Cancel
            </button>
          </div>
           <p className="mt-3 text-xs text-slate-500 text-center">
            This will open your default email client to send the message.
          </p>
        </form>
      </div>
    </div>
  );
};

export default SupportModal;