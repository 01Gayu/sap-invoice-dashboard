import StatusBadge from "./StatusBadge";

function InvoiceList({ invoices, onSelect }) {
  return (
    <div className="invoice-list">
      <table>
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>Supplier</th>
            <th>PO</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Exception Reason</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv) => (
            <tr key={inv.id} onClick={() => onSelect(inv.id)}>
              <td>{inv.id}</td>
              <td>{inv.supplier}</td>
              <td>{inv.poNumber || "—"}</td>
              <td>₹{inv.amount.toLocaleString()}</td>
              <td>
                <StatusBadge status={inv.displayStatus} />
              </td>
              <td>{inv.validation.exceptions.map((e) => e.type).join(", ") || "None"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default InvoiceList;