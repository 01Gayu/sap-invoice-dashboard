function StatusBadge({ status }) {
    const colorClass =
      status === "APPROVED" ? "badge-green" : status === "HELD" ? "badge-red" : "badge-yellow";
  
    return <span className={`badge ${colorClass}`}>{status}</span>;
  }
  
  export default StatusBadge;