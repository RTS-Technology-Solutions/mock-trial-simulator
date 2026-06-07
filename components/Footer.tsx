
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-800 text-slate-400 text-center p-4 mt-auto">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Legal Mock Trial Simulator. For demonstration purposes only.
      </p>
      <p className="text-xs mt-1">
        AI-generated content may require verification. Always consult with legal professionals.
      </p>
    </footer>
  );
};

export default Footer;
