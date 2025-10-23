import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Campus Complaints</h1>
      <div className="space-x-4">
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          HOME
        </NavLink>

        <NavLink
          to="/submit"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          Add Complaints
        </NavLink>
        
        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          
        </NavLink>
        <NavLink
          to="/register"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          Register
        </NavLink>

        <NavLink
          to="/logout"
          className={({ isActive }) =>
            isActive ? "underline font-semibold" : "hover:underline"
          }
        >
          Logout
        </NavLink>

      </div>
    </nav>
  );
}
