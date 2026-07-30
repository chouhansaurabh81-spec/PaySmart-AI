import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar({ title = "Dashboard" }) {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const logout = () => {
    if (window.confirm("Logout?")) {
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    }
  };

  return (
    <header className="bg-white shadow-md px-8 py-5 flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-gray-500">{today}</p>
      </div>

      <div className="flex items-center gap-5">
        <FaBell
          className="text-2xl text-gray-600 cursor-pointer hover:text-green-600"
        />

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-lg text-white"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;