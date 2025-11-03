export const parse = (xmlString) => {
  try {
    const parse = new DOMParser();
    const xmlDoc = parse.parseFromString(xmlString, "text/xml");

    const getTextContent = (field) => {
      const element = xmlDoc.querySelector(field);
      return element ? element.textContent.trim() : null;
    };

    const id = getTextContent("id");
    const date = getTextContent("date");
    const total = getTextContent("total");

    const name = getTextContent("customer > name");
    const address = getTextContent("customer > address");
    const email = getTextContent("customer > email");

    const items = xmlDoc.querySelectorAll("items > item");
    const element = Array.from(items).map((items) => {
      const description = items
        .querySelector("description")
        ?.textContent.trim();
      const quantity = items.querySelector("quantity")?.textContent.trim();
      const price = items.querySelector("price")?.textContent.trim();

      return {
        description: description || "unknown",
        quantity: quantity ? parseInt(quantity, 10) : 0,
        price: price ? parseFloat(price) : 0,
      };
    });
  } catch (error) {
    console.log(error);
  }
};
