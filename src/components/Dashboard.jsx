function Dashboard({ invoices }) {
    const total = invoices.length;
    const matched = invoices.filter((i) => i.displayStatus === "APPROVED").length;
    const exceptions = invoices.filter((i) => i.displayStatus !== "APPROVED").length;
    const pendingReview = invoices.filter((i) => i.displayStatus === "SEND FOR REVIEW").length;
    const exceptionValue = invoices
      .filter((i) => i.displayStatus !== "APPROVED")
      .reduce((sum, i) => sum + i.amount, 0);
  
    const cards = [
      { label: "Total Invoices", value: total },
      { label: "Matched Invoices", value: matched },
      { label: "Exceptions", value: exceptions },
      { label: "Pending Review", value: pendingReview },
      { label: "Total Exception Value", value: `₹${exceptionValue.toLocaleString()}` },
    ];
  
    return (
      <div className="dashboard">
        <div className="card-grid">
          {cards.map((c) => (
            <div className="kpi-card" key={c.label}>
              <div className="kpi-value">{c.value}</div>
              <div className="kpi-label">{c.label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  export default Dashboard;