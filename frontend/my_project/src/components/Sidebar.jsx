import { NavLink } from "react-router-dom";

const menuItems = [
  { label: "📊 Dashboard", path: "/dashboard" },
  { label: "💰 Income", path: "/income" },
  { label: "💸 Expense", path: "/expense" },
  { label: "🧾 Bills", path: "/bill" },
  { label: "📑 Transactions", path: "/transactions" },
  { label: "📈 Analytics", path: "/analytics" },
  { label: "🤖 AI Assistant", path: "/ai-assistant" },
  { label: "👤 Profile", path: "/profile" },
  {label: "AI Insights", path: "/ai-insights" },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 shadow-xl">
      <h1 className="text-3xl font-bold text-green-400 mb-10">
        PaySmart-AI
      </h1>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-3 rounded-xl transition duration-200 ${
                isActive
                  ? "bg-green-500 text-white"
                  : "hover:bg-gray-800"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;