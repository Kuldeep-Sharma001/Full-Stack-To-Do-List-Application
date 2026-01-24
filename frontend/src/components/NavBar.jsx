import { NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function NavBar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("login");

  async function logout() {
    try {
      const response = await fetch("http://localhost:3001/logout", {
        method: "get",
        credentials: "include",
      });
      const result = await response.json();

      if (result.success) {
        localStorage.removeItem("login"); 
        toast.success("Logged out successfully");
        navigate("/login");
      }
    } catch (error) {
      toast.error("Logout failed");
      localStorage.removeItem("login");
      navigate("/login");
    }
  }

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold px-3 py-2 bg-blue-50 rounded-md transition duration-300"
      : "text-gray-600 hover:text-blue-500 font-medium px-3 py-2 transition duration-300";

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="shrink-0 flex items-center">
            <span className="text-2xl font-bold text-blue-600">
              ToDo<span className="text-gray-800">App</span>
            </span>
          </div>
          <ul className="flex space-x-4">
            {isLoggedIn ? (
              <>
                <li>
                  <NavLink to="/" className={linkClass}>
                    List
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/add" className={linkClass}>
                    Add Task
                  </NavLink>
                </li>
                <li>
                  <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition duration-300 shadow-sm text-sm font-medium"
                  >
                    Log Out
                  </button>
                </li>
              </>
            ) : (
              <li>
                <NavLink to="/login" className={linkClass}>
                  Log In
                </NavLink>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
