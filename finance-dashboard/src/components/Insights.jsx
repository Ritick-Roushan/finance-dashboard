import { useContext, useMemo } from "react";
import { AppContext } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const {
    highestCategory,
    totalExpense,
    totalIncome,
    currentMonthExpense,
    prevMonthExpense,
    insightText,
  } = useMemo(() => {
    if (!transactions.length) {
      return {};
    }

    const expenses = transactions.filter((t) => t.type === "expense");
    const income = transactions.filter((t) => t.type === "income");

    // Total values
    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);

    // Highest spending category
    const categoryMap = {};
    expenses.forEach((t) => {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    });

    const highestCategory = Object.entries(categoryMap).reduce(
      (max, curr) => (curr[1] > max[1] ? curr : max),
      ["None", 0]
    );

    //  Monthly comparison
    const currentMonth = new Date().getMonth();
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;

    const currentMonthExpense = expenses
      .filter((t) => new Date(t.date).getMonth() === currentMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    const prevMonthExpense = expenses
      .filter((t) => new Date(t.date).getMonth() === prevMonth)
      .reduce((sum, t) => sum + t.amount, 0);

    //  Insight logic
    let insightText = "Your spending is stable.";

    if (currentMonthExpense > prevMonthExpense) {
      insightText = "⚠️ Spending increased compared to last month.";
    } else if (currentMonthExpense < prevMonthExpense) {
      insightText = "✅ Spending decreased compared to last month.";
    }

    if (totalIncome > totalExpense) {
      insightText += " You are saving money 👍";
    } else {
      insightText += " You are overspending ⚠️";
    }

    return {
      highestCategory,
      totalExpense,
      totalIncome,
      currentMonthExpense,
      prevMonthExpense,
      insightText,
    };
  }, [transactions]);

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 mt-6">
      
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Insights
      </h2>

      {/* Grid Layout */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Highest Category */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Highest Spending
          </p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
            {highestCategory?.[0] || "-"}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            ₹ {highestCategory?.[1]?.toLocaleString("en-IN") || 0}
          </p>
        </div>

        {/* Monthly Comparison */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            This Month Expense
          </p>
          <p className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
            ₹ {currentMonthExpense?.toLocaleString("en-IN") || 0}
          </p>
          <p className="text-xs text-gray-400">
            Last Month: ₹ {prevMonthExpense?.toLocaleString("en-IN") || 0}
          </p>
        </div>

        {/* Net Balance */}
        <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Net Balance
          </p>
          <p
            className={`text-lg font-semibold mt-1 ${
              totalIncome >= totalExpense
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            ₹ {(totalIncome - totalExpense)?.toLocaleString("en-IN") || 0}
          </p>
        </div>

      </div>

      {/* Insight Message */}
      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl text-sm text-blue-700 dark:text-blue-300">
        {insightText}
      </div>

    </div>
  );
};

export default Insights;