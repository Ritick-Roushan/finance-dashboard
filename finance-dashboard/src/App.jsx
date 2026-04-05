import Header from "./components/Header";
import RoleSwitcher from "./components/RoleSwitcher";
import SummaryCard from "./components/SummaryCard";
import ChartSection from "./components/ChartSection";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import AddTransaction from "./components/AddTransaction";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import { motion } from "framer-motion";

function App() {
  const { transactions } = useContext(AppContext);

  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);
  const balance = income - expense;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-300">
      <Header />

      <div className="p-4 space-y-4">
        <RoleSwitcher />

        <div className="grid md:grid-cols-3 gap-4">
          <SummaryCard title="Balance" value={balance} color="bg-gradient-to-r from-indigo-500 to-purple-500" />
          <SummaryCard title="Income" value={income} color="bg-gradient-to-r from-green-400 to-green-600" />
          <SummaryCard title="Expenses" value={expense} color="bg-gradient-to-r from-red-400 to-red-600" />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <ChartSection />
        </motion.div>

        <AddTransaction />

        <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
          <Transactions />
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Insights />
        </motion.div>
      </div>
    </div>
  );
}

export default App;