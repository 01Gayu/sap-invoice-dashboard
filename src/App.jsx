import { useState, useMemo } from "react";
import { invoices as mockInvoices } from "./data/mockData";
import { validateInvoice } from "./utils/validation";
import Dashboard from "./components/Dashboard";
import InvoiceList from "./components/InvoiceList";
import InvoiceDetail from "./components/InvoiceDetail";
import "./App.css";

function App() {
  const [invoices, setInvoices] = useState(mockInvoices);
  const [view, setView] = useState("dashboard");
  const [selectedId, setSelectedId] = useState(null);

  // Recompute validation + amount + current status for every invoice on every render
  const processedInvoices = useMemo(() => {
    return invoices.map((inv) => {
      const validation = validateInvoice(inv);
      const amount = inv.invoiceQty * inv.invoicePrice;
      const displayStatus = inv.decision || validation.status;
      return { ...inv, validation, amount, displayStatus };
    });
  }, [invoices]);

  function handleDecision(id, decision) {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, decision } : inv)));
  }

  function openInvoice(id) {
    setSelectedId(id);
    setView("detail");
  }

  const selectedInvoice = processedInvoices.find((inv) => inv.id === selectedId);

  return (
    <div className="app">
      <header className="topbar">
        <h1>AP Invoice Exception Manager</h1>
        <nav>
          <button className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}>
            Dashboard
          </button>
          <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>
            Invoices
          </button>
        </nav>
      </header>

      <main>
        {view === "dashboard" && <Dashboard invoices={processedInvoices} />}
        {view === "list" && <InvoiceList invoices={processedInvoices} onSelect={openInvoice} />}
        {view === "detail" && selectedInvoice && (
          <InvoiceDetail invoice={selectedInvoice} onDecision={handleDecision} onBack={() => setView("list")} />
        )}
      </main>
    </div>
  );
}

export default App;