
import React, { useRef } from 'react';

interface FileUploadProps {
  onFileUpload: (files: FileList | null) => void;
  disabled?: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFileUpload(event.target.files);
    // Reset file input to allow re-uploading the same file if needed after removal
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-lg hover:border-sky-500 transition-colors duration-200 bg-slate-50">
      <input
        type="file"
        id="file-upload"
        ref={fileInputRef}
        multiple
        accept=".pdf"
        onChange={handleFileChange}
        className="hidden"
        disabled={disabled}
      />
      <label
        htmlFor="file-upload"
        className={`w-full flex flex-col items-center px-4 py-6 rounded-lg tracking-wide uppercase cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-sky-100 hover:text-sky-700'}`}
      >
        <svg className="w-10 h-10 mb-3 text-slate-400 group-hover:text-sky-600" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M16.88 9.1A4 4 0 0 1 16 17H5a5 5 0 0 1-1-9.9V7a3 3 0 0 1 4.52-2.59A4.98 4.98 0 0 1 17 8c0 .38-.04.74-.12 1.1zM11 11h3l-4-4-4 4h3v3h2v-3z" />
        </svg>
        <span className="text-base leading-normal text-slate-600 group-hover:text-sky-700">Select PDF files</span>
        <span className="mt-1 text-xs text-slate-500 group-hover:text-sky-600">or drag and drop</span>
      </label>
      <p className="mt-2 text-xs text-slate-500">Only PDF documents are accepted.</p>
    </div>
  );
};

export default FileUpload;
