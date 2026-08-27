import StatusBadge from "./StatusBadge";
import { generateExplanation } from "../utils/aiExplanation";

function InvoiceDetail({ invoice, onDecision, onBack }) {
  const explanation = generateExplanation(invoice, invoice.validation);

  return (
    <div className="invoice-detail">
      <button className="back-btn" onClick={onBack}>
        ← Back to list
      </button>
      <h2>
        {invoice.id} — {invoice.supplier}
      </h2>

      <div className="detail-grid">
        <div>
          <span>PO Quantity</span>
          <strong>{invoice.poQty ?? "—"}</strong>
        </div>
        <div>
          <span>Received Quantity</span>
          <strong>{invoice.receivedQty ?? "—"}</strong>
        </div>
        <div>
          <span>Invoice Quantity</span>
          <strong>{invoice.invoiceQty}</strong>
        </div>
        <div>
          <span>PO Price</span>
          <strong>{invoice.poPrice ? `₹${invoice.poPrice}` : "—"}</strong>
        </div>
        <div>
          <span>Invoice Price</span>
          <strong>₹{invoice.invoicePrice}</strong>
        </div>
        <div>
          <span>Validation Result</span>
          <StatusBadge status={invoice.validation.status} />
        </div>
      </div>

      <div className="ai-panel">
        <h3>AI Explanation</h3>
        <p>{explanation}</p>
      </div>

      <div className="decision-panel">
        <h3>Decision</h3>
        <p>
          Current status: <StatusBadge status={invoice.displayStatus} />
        </p>
        <div className="action-buttons">
          <button className="approve" onClick={() => onDecision(invoice.id, "APPROVED")}>
            Approve
          </button>
          <button className="hold" onClick={() => onDecision(invoice.id, "HELD")}>
            Hold
          </button>
          <button className="review" onClick={() => onDecision(invoice.id, "SEND FOR REVIEW")}>
            Send for Review
          </button>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetail;