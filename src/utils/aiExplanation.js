// Generates a plain-English recommendation for a flagged invoice.
// This simulates what an LLM call would return, without needing a live API key —
// safe to swap for a real API call later if you have time left.

export function generateExplanation(invoice, validation) {
    if (validation.exceptions.length === 0) {
      return "This invoice fully matches its Purchase Order and Goods Receipt on both quantity and price. No action needed beyond standard approval.";
    }
  
    const messages = validation.exceptions.map((e) => e.message).join(" ");
    const exposure = calculateExposure(invoice, validation);
  
    const recommendation =
      validation.status === "SEND FOR REVIEW"
        ? "Recommend sending this to AP for a manual PO lookup before any payment is processed."
        : "Recommend holding payment until the discrepancy is resolved with the supplier or the receiving warehouse.";
  
    return `${messages} ${exposure} ${recommendation}`;
  }
  
  function calculateExposure(invoice, validation) {
    const hasPriceVariance = validation.exceptions.some((e) => e.type === "PRICE_VARIANCE");
    const hasQtyMismatch = validation.exceptions.some((e) => e.type === "QUANTITY_MISMATCH");
  
    if (hasPriceVariance && invoice.poPrice) {
      const diff = (invoice.invoicePrice - invoice.poPrice) * invoice.invoiceQty;
      if (diff > 0) return `If approved as-is, this results in an overcharge of ₹${diff.toFixed(2)}.`;
    }
    if (hasQtyMismatch) {
      const overQty = invoice.invoiceQty - invoice.receivedQty;
      return `AP would be paying for ${overQty} more units than were actually received.`;
    }
    return "";
  }