// src/App.jsx
import { useState } from 'react';
import Dropzone from './components/Dropzone';
import InvoiceDisplay from './components/InvoiceDisplay';
import { parseInvoiceXML } from './utils/parseXML';
import './index.css';

function App() {
  // State to hold our parsed invoice data
  const [invoiceData, setInvoiceData] = useState(null);
  
  // State to hold any error messages
  const [error, setError] = useState(null);

  /**
   * This function is called when user drops/selects a file
   * @param {File} file - The file object from the browser
   */
  const handleFileUpload = (file) => {
    // Clear any previous errors
    setError(null);
    setInvoiceData(null);

    // Check if it's an XML file
    if (!file.name.endsWith('.xml')) {
      setError('Please upload an XML file');
      return;
    }

    // FileReader is used to read file contents in the browser
    const reader = new FileReader();

    // This function runs when file is successfully read
    reader.onload = (e) => {
      try {
        const xmlString = e.target.result;
        console.log(e.target.result)
        const parsedData = parseInvoiceXML(xmlString);
        setInvoiceData(parsedData);
      } catch (err) {
        setError(err.message);
      }
    };

    // This function runs if file reading fails
    reader.onerror = () => {
      setError('Failed to read file');
    };

    // Start reading the file as text
    reader.readAsText(file);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Invoice XML Parser
        </h1>

        {/* Show error message if there is one */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800 font-medium">Error: {error}</p>
          </div>
        )}

        {/* The dropzone component */}
        <Dropzone onFileUpload={handleFileUpload} />

        {/* The display component - only shows if we have data */}
        <InvoiceDisplay invoiceData={invoiceData} />
      </div>
    </div>
  );
}

export default App;