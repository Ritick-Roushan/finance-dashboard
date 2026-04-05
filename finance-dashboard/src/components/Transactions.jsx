import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const Transactions = () => {
  const {
    transactions,
    search,
    setSearch,
    role,
    deleteTransaction,
    updateTransaction,
    exportCSV,
    exportJSON,
  } = useContext(AppContext);

  const [sortKey, setSortKey] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});

  const filtered = transactions.filter((t) =>
    `${t.date} ${t.category} ${t.amount} ${t.type}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (!sortKey) return 0;

    let valA = a[sortKey];
    let valB = b[sortKey];

    if (sortKey === "date") {
      return sortOrder === "asc"
        ? new Date(valA) - new Date(valB)
        : new Date(valB) - new Date(valA);
    }

    if (sortKey === "amount") {
      return sortOrder === "asc" ? valA - valB : valB - valA;
    }

    return sortOrder === "asc"
      ? valA.toString().localeCompare(valB.toString())
      : valB.toString().localeCompare(valA.toString());
  });

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const handleEdit = (t) => {
    setEditId(t.id);
    setEditData({ ...t });
  };

  const handleSave = () => {
    if (
      editData.date &&
      editData.category &&
      editData.amount !== "" &&
      editData.type
    ) {
      updateTransaction(editData);
    }
    setEditId(null);
  };

  const handleCancel = () => {
    setEditId(null);
    setEditData({});
  };

  const getSortIcon = (key) => {
    if (sortKey !== key) return "↕";
    return sortOrder === "asc" ? "↑" : "↓";
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden mt-6">

      {/* HEADER */}
      <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 dark:border-gray-700 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white">
          Transactions
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">

          {/* Search */}
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full sm:flex-1 lg:w-72 px-3 sm:px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Buttons */}
          <div className="flex gap-2">
            <button
              onClick={exportCSV}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
            >
              CSV
            </button>

            <button
              onClick={exportJSON}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
            >
              JSON
            </button>
          </div>

        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-150 divide-y divide-gray-200 dark:divide-gray-700">

          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th onClick={() => handleSort("date")} className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium cursor-pointer">
                Date {getSortIcon("date")}
              </th>
              <th onClick={() => handleSort("category")} className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium cursor-pointer">
                Category {getSortIcon("category")}
              </th>
              <th onClick={() => handleSort("amount")} className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium cursor-pointer">
                Amount {getSortIcon("amount")}
              </th>
              <th onClick={() => handleSort("type")} className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium cursor-pointer">
                Type {getSortIcon("type")}
              </th>
              {role === "admin" && <th className="px-4 sm:px-6 py-3 sm:py-4">Actions</th>}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 5 : 4} className="text-center py-8 text-sm">
                  No transactions found
                </td>
              </tr>
            ) : (
              sorted.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">

                  {/* DATE */}
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                    {editId === t.id ? (
                      <input
                        type="date"
                        value={editData.date || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, date: e.target.value })
                        }
                        className="border px-2 py-1 text-sm"
                      />
                    ) : t.date}
                  </td>

                  {/* CATEGORY */}
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm wrap-break-words">
                    {editId === t.id ? (
                      <input
                        value={editData.category || ""}
                        onChange={(e) =>
                          setEditData({ ...editData, category: e.target.value })
                        }
                        className="border px-2 py-1 text-sm"
                      />
                    ) : t.category}
                  </td>

                  {/* AMOUNT */}
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                    {editId === t.id ? (
                      <input
                        type="number"
                        value={editData.amount || ""}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            amount: Number(e.target.value),
                          })
                        }
                        className="border px-2 py-1 text-sm"
                      />
                    ) : (
                      <span className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                        ₹ {Number(t.amount).toLocaleString("en-IN")}
                      </span>
                    )}
                  </td>

                  {/* TYPE */}
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                    {editId === t.id ? (
                      <select
                        value={editData.type}
                        onChange={(e) =>
                          setEditData({ ...editData, type: e.target.value })
                        }
                        className="border px-2 py-1 text-sm"
                      >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </select>
                    ) : t.type}
                  </td>

                  {/* ACTIONS */}
                  {role === "admin" && (
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-sm">
                      {editId === t.id ? (
                        <div className="flex flex-wrap gap-2">
                          <button onClick={handleSave} className="text-green-500">Save</button>
                          <button onClick={handleCancel}>Cancel</button>
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          <button onClick={() => handleEdit(t)} className="text-blue-500">Edit</button>
                          <button
                            onClick={() => {
                              if (window.confirm("Delete this transaction?")) {
                                deleteTransaction(t.id);
                              }
                            }}
                            className="text-red-500"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  )}

                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>

      {/* Footer */}
      {sorted.length > 0 && (
        <div className="px-4 sm:px-6 py-3 text-xs sm:text-sm text-gray-500">
          Showing {sorted.length} transaction{sorted.length !== 1 ? "s" : ""}
        </div>
      )}
    </div>
  );
};

export default Transactions;