// src/components/Dropzone.jsx
import { useState } from 'react';

function Dropzone({ onFileUpload }) {
  // Local state to track if user is dragging over the zone
  const [isDragging, setIsDragging] = useState(false);

  /**
   * Prevents default browser behavior (opening the file)
   */
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  /**
   * When user drags away from the zone
   */
  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  /**
   * When user drops the file
   */
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    // Get the files from the drop event
    const files = e.dataTransfer.files;
    
    if (files.length > 0) {
      // Pass the first file to our parent component
      onFileUpload(files[0]);
    }
  };

  /**
   * When user clicks to upload (alternative to drag-drop)
   */
  const handleFileInput = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      onFileUpload(files[0]);
    }
  };

  return (
    <div className="mb-8">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          border-2 border-dashed rounded-lg p-12 text-center
          transition-colors duration-200 cursor-pointer
          ${isDragging 
            ? 'border-blue-500 bg-blue-50' 
            : 'border-gray-300 bg-white hover:border-gray-400'
          }
        `}
      >
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          stroke="currentColor"
          fill="none"
          viewBox="0 0 48 48"
        >
          <path
            d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        
        <p className="mt-4 text-lg text-gray-600">
          Drag and drop your XML invoice file here
        </p>
        <p className="mt-2 text-sm text-gray-500">or</p>
        
        <label className="mt-4 inline-block">
          <span className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer inline-block">
            Browse Files
          </span>
          <input
            type="file"
            accept=".xml"
            onChange={handleFileInput}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}

export default Dropzone;