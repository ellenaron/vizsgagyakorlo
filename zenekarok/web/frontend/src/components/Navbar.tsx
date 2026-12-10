import { NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-neutral-400">
      <div className="flex">
        <button
          className="hover:text-taupe-100 p-2 sm:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
        <div className="flex-1 justify-center items-center hidden sm:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
            }
          >
            Kezdőoldal
          </NavLink>
          <NavLink
            to="/zenekarok"
            className={({ isActive }) =>
              `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
            }
          >
            A rock zene nagy csapatai
          </NavLink>
          <NavLink
            to="/hozzaadasZenekar"
            className={({ isActive }) =>
              `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
            }
          >
            Együttes feltöltése
          </NavLink>
        </div>
      </div>
      <div
        className={`absolute flex-col bg-neutral-400 w-full ${open ? "flex" : "hidden"}`}
      >
        <NavLink
          to="/"
          className={({ isActive }) =>
            `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
          }
        >
          Kezdőoldal
        </NavLink>
        <NavLink
          to="/zenekarok"
          className={({ isActive }) =>
            `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
          }
        >
          A rock zene nagy csapatai
        </NavLink>
        <NavLink
          to="/hozzaadasZenekar"
          className={({ isActive }) =>
            `text-lg p-2 hover:text-taupe-100 font-bold ${isActive ? "text-taupe-100" : ""}`
          }
        >
          Együttes feltöltése
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
