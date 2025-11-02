export const parseInvoiceXML = (xmlString) => {
  try {
    // Add this debug line
    console.log("📄 Raw XML string:", xmlString);

    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlString, "text/xml");

    // Add more debug info
    console.log("📋 Parsed XML document:", xmlDoc);

    const parseError = xmlDoc.querySelector("parsererror");
    if (parseError) {
      // Show the actual error message from the parser
      console.error("❌ Parse error details:", parseError.textContent);
      throw new Error("Invalid XML format");
    }
    const getTextContent = (selector) => {
      const element = xmlDoc.querySelector(selector);
      return element ? element.textContent.trim() : null;
    };

    // Step 4: Extract basic fields
    const id = getTextContent("id");
    const date = getTextContent("date");
    const total = getTextContent("total");

    // Step 5: Extract customer information
    const customerName = getTextContent("customer > name");
    const customerAddress = getTextContent("customer > address");
    const customerEmail = getTextContent("customer > email");
    // Step 6: Validate required fields
    if (!id) throw new Error("Invoice ID is missing");
    if (!customerName) throw new Error("Customer name is missing");

    // Step 7: Extract items (this is trickier because there are multiple)
    const itemElements = xmlDoc.querySelectorAll("items > item");
    const items = Array.from(itemElements).map((itemElement) => {
      const description = itemElement
        .querySelector("description")
        ?.textContent.trim();
      const quantity = itemElement
        .querySelector("quantity")
        ?.textContent.trim();
      const price = itemElement.querySelector("price")?.textContent.trim();

      return {
        description: description || "Unknown",
        quantity: quantity ? parseInt(quantity, 10) : 0,
        price: price ? parseFloat(price) : 0,
      };
    });

    // Step 8: Calculate total if not provided
    const calculatedTotal = items.reduce((sum, item) => {
      return sum + item.quantity * item.price;
    }, 0);

    // Step 9: Return the structured data
    return {
      id,
      date: date || "N/A",
      customer: {
        name: customerName,
        address: customerAddress || "N/A",
        email: customerEmail || "N/A",
      },
      items,
      total: total ? parseFloat(total) : calculatedTotal,
    };
  } catch (error) {
    // Re-throw with a more descriptive message
    throw new Error(`Failed to parse XML: ${error.message}`);
  }
};
