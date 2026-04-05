import { motion } from "framer-motion";

const SummaryCard = ({ title, value }) => {

  // ✅ AUTO COLOR BASED ON TITLE
  const getColorClasses = () => {
    const t = title.toLowerCase();

    if (t.includes("income")) {
      return "from-emerald-500 to-teal-500 shadow-emerald-500/30";
    }
    if (t.includes("expense")) {
      return "from-red-500 to-rose-500 shadow-red-500/30";
    }
    if (t.includes("balance")) {
      return "from-blue-500 to-indigo-500 shadow-blue-500/30";
    }

    // fallback
    return "from-purple-500 to-violet-500 shadow-purple-500/30";
  };

  const gradientClass = getColorClasses();

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`bg-linear-to-br ${gradientClass} p-6 rounded-2xl text-white shadow-lg relative overflow-hidden`}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle,#ffffff10_1px,transparent_1px)] bg-size-[20px_20px]" />

      {/* Accent bar */}
      <div className="absolute top-0 left-0 h-1.5 w-16 bg-white/40 rounded-br-xl" />

      <div className="relative z-10">
        <h3 className="text-xs font-medium opacity-80 tracking-wide uppercase">
          {title}
        </h3>

        <p className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
          ₹ {Number(value || 0).toLocaleString("en-IN")}
        </p>
      </div>

      {/* Decorative symbol */}
      <div className="absolute bottom-4 right-4 text-5xl opacity-10">
        ₹
      </div>
    </motion.div>
  );
};

export default SummaryCard;