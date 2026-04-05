import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useContext, useState, useMemo } from "react";
import { AppContext } from "../context/AppContext";

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
  "#8b5cf6",
  "#f43f5e",
];

const ChartSection = () => {
  const { transactions } = useContext(AppContext);

  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-16 sm:py-20 text-gray-400 text-sm sm:text-base">
        No data available
      </div>
    );
  }

  const { trendData, totalExpense, categoryData } = useMemo(() => {
    let balance = 0;

    const trend = transactions.map((t) => {
      if (t.type === "income") balance += t.amount;
      else balance -= t.amount;

      return {
        date: t.date,
        income: t.type === "income" ? t.amount : 0,
        expense: t.type === "expense" ? t.amount : 0,
        balance,
      };
    });

    const expenseTransactions = transactions.filter(
      (t) => t.type === "expense"
    );

    const totalExp = expenseTransactions.reduce(
      (sum, t) => sum + t.amount,
      0
    );

    let catData = Object.values(
      expenseTransactions.reduce((acc, curr) => {
        if (!acc[curr.category]) {
          acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += curr.amount;
        return acc;
      }, {})
    );

    const MAX_PIE_SLICES = 6;

    if (catData.length > MAX_PIE_SLICES) {
      catData.sort((a, b) => b.value - a.value);
      const top = catData.slice(0, MAX_PIE_SLICES - 1);
      const other = catData
        .slice(MAX_PIE_SLICES - 1)
        .reduce((sum, c) => sum + c.value, 0);

      catData = [...top, { name: "Other", value: other }];
    } else {
      catData.sort((a, b) => b.value - a.value);
    }

    return {
      trendData: trend,
      totalExpense: totalExp,
      categoryData: catData,
    };
  }, [transactions]);

  return (
    <div className="space-y-6 sm:space-y-8">
      
      {/* Title */}
      <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white">
        Analytics Overview
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">

        {/* LINE CHART */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm p-4 sm:p-6 lg:p-8">
          <h3 className="text-base sm:text-lg lg:text-xl font-semibold mb-4 sm:mb-6 text-gray-900 dark:text-white">
            Financial Trend
          </h3>

          <ResponsiveContainer width="100%" height={250} className="sm:h-75 lg:h-80">
            <LineChart data={trendData}>
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "none",
                  borderRadius: "10px",
                  color: "#fff",
                }}
              />

              <Legend wrapperStyle={{ fontSize: "12px" }} />

              <Line type="monotone" dataKey="income" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="balance" stroke="#6366f1" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm p-4 sm:p-6 lg:p-8">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900 dark:text-white">
              Expense Breakdown
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
              Total Expense: ₹ {totalExpense.toLocaleString("en-IN")}
            </p>
          </div>

          <ResponsiveContainer width="100%" height={250} className="sm:h-70 lg:h-75">
            <PieChart>
              <Pie
                data={categoryData}
                dataKey="value"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={90}
                activeIndex={
                  activeIndex !== null ? activeIndex : selectedIndex
                } // ✅ KEY FIX
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={(_, index) =>
                  setSelectedIndex((prev) =>
                    prev === index ? null : index
                  )
                }
              >
                {categoryData.map((entry, i) => (
                  <Cell
                    key={`cell-${i}`}
                    fill={COLORS[i % COLORS.length]}
                    style={{ cursor: "pointer" }}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(value, name) => [
                  `₹ ${value.toLocaleString("en-IN")}`,
                  name,
                ]}
                contentStyle={{
                  backgroundColor: "#111827",
                  border: "none",
                  borderRadius: "10px",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default ChartSection;