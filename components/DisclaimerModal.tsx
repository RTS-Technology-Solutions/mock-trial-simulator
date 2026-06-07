
import React from 'react';

interface DisclaimerModalProps {
  title: string;
  children: React.ReactNode;
  onAgree: () => void;
}

const DisclaimerModal: React.FC<DisclaimerModalProps> = ({ title, children, onAgree }) => {
  return (
    <div 
        className="fixed inset-0 bg-slate-800 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity duration-300 ease-in-out"
        aria-labelledby="disclaimer-title"
        role="dialog"
        aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 sm:p-8 transform transition-all duration-300 ease-in-out scale-100">
        <h2 id="disclaimer-title" className="text-2xl font-semibold text-slate-800 mb-6 text-center">
          {title}
        </h2>
        <div className="max-h-[60vh] overflow-y-auto pr-2 text-slate-700">
            {children}
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={onAgree}
            className="w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md transition duration-150 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-opacity-50"
            aria-label="Agree and Proceed"
          >
            Agree & Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;
