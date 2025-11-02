// src/components/InvoiceDisplay.jsx

function InvoiceDisplay({ invoiceData }) {
  // If no data, show a helpful message
  if (!invoiceData) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No invoice loaded yet</p>
        <p className="text-sm mt-2">Upload an XML file to get started</p>
      </div>
    );
  }

  /**
   * Downloads the invoice data as JSON
   */
  const handleDownload = () => {
    // Convert JavaScript object to JSON string (pretty printed)
    const jsonString = JSON.stringify(invoiceData, null, 2);
    
    // Create a Blob (Binary Large Object) - a file-like object
    const blob = new Blob([jsonString], { type: 'application/json' });
    
    // Create a temporary URL for the Blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary link and click it programmatically
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-${invoiceData.id}.json`;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Header with invoice ID and download button */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Invoice #{invoiceData.id}</h2>
          <p className="text-gray-600 mt-1">Date: {invoiceData.date}</p>
        </div>
        <button
          onClick={handleDownload}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Download JSON
        </button>
      </div>

      {/* Customer Information */}
      <div className="mb-6 pb-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Customer Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Name</p>
            <p className="font-medium text-gray-800">{invoiceData.customer.name}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Email</p>
            <p className="font-medium text-gray-800">{invoiceData.customer.email}</p>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm text-gray-600">Address</p>
            <p className="font-medium text-gray-800">{invoiceData.customer.address}</p>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Items</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Quantity</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Price</th>
                <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {invoiceData.items.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-800">{item.description}</td>
                  <td className="px-4 py-3 text-center text-gray-800">{item.quantity}</td>
                  <td className="px-4 py-3 text-right text-gray-800">${item.price.toFixed(2)}</td>
                  <td className="px-4 py-3 text-right font-medium text-gray-800">
                    ${(item.quantity * item.price).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-end">
        <div className="bg-gray-50 px-6 py-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Total Amount</p>
          <p className="text-2xl font-bold text-gray-800">${invoiceData.total.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDisplay;