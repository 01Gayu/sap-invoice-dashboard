// The 3-way match engine: PO vs Goods Receipt vs Invoice.
// This mirrors what SAP's Logistics Invoice Verification (MIRO) checks automatically.

const PRICE_TOLERANCE = 0.02; // 2% — invoices within this band are not flagged

export function validateInvoice(inv) {
  const exceptions = [];

  if (!inv.poNumber) {
    exceptions.push({
      type: "NO_PO_MATCH",
      message: "No matching Purchase Order found for this invoice.",
    });
  } else {
    if (!inv.receivedQty || inv.receivedQty === 0) {
      exceptions.push({
        type: "GOODS_NOT_RECEIVED",
        message: "Goods Receipt has not been posted for this PO yet.",
      });
    } else if (inv.invoiceQty > inv.receivedQty) {
      exceptions.push({
        type: "QUANTITY_MISMATCH",
        message: `Invoice quantity (${inv.invoiceQty}) exceeds received quantity (${inv.receivedQty}).`,
      });
    }

    if (inv.poPrice) {
      const priceDiffPct = Math.abs(inv.invoicePrice - inv.poPrice) / inv.poPrice;
      if (priceDiffPct > PRICE_TOLERANCE) {
        exceptions.push({
          type: "PRICE_VARIANCE",
          message: `Invoice price (₹${inv.invoicePrice}) differs from PO price (₹${inv.poPrice}) by ${(priceDiffPct * 100).toFixed(1)}%.`,
        });
      }
    }
  }

  let status;
  if (exceptions.length === 0) {
    status = "APPROVED";
  } else if (exceptions.some((e) => e.type === "NO_PO_MATCH")) {
    status = "SEND FOR REVIEW";
  } else {
    status = "HELD";
  }

  return { status, exceptions };
}