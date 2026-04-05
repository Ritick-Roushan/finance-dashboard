import { createContext, useEffect, useState, useMemo } from "react";
import { transactionsData } from "../data/mockData";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {

  //  LOAD TRANSACTIONS SAFELY
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem("transactions");
      return saved ? JSON.parse(saved) : transactionsData;
    } catch {
      return transactionsData;
    }
  });

  const [role, setRole] = useState("viewer");
  const [search, setSearch] = useState("");

  // DARK MODE
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem("darkMode");
    return stored ? stored === "true" : false;
  });

  // SAVE TRANSACTIONS
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // APPLY DARK MODE
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);

    const root = document.documentElement;

    if (darkMode) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [darkMode]);

  // ADD TRANSACTION
  const addTransaction = (tx) => {
    setTransactions((prev) => [
      ...prev,
      { id: Date.now(), ...tx },
    ]);
  };

  // UPDATE TRANSACTION
  const updateTransaction = (updatedTx) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
  };

  // DELETE TRANSACTION
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Export as JSON
  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: "application/json",
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  // Export as CSV
  const exportCSV = () => {
    const headers = ["Date", "Category", "Amount", "Type"];

    const rows = transactions.map((t) => [
      t.date,
      t.category,
      t.amount,
      t.type,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();

    URL.revokeObjectURL(url); //
  };

  // MEMOIZED VALUE
  const value = useMemo(() => ({
    transactions,
    role,
    setRole,
    search,
    setSearch,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    exportJSON,
    exportCSV,
    darkMode,
    setDarkMode,
  }), [transactions, role, search, darkMode]);

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};