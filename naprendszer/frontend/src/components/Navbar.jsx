import { NavLink } from "react-router";
import { House, Earth, CirclePlus, X, Menu } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <nav className="bg-emerald-200 z-50 flex flex-col justify-center items-start relative">
                <div className="flex w-full">
                    <button
                        onClick={(e) => setOpen(!open)}
                        className="p-2 m-2 rounded-md sm:hidden hover:bg-emerald-300"
                    >
                        {open ? (
                            <X color="oklch(21.4% 0.009 43.1)" />
                        ) : (
                            <Menu color="oklch(21.4% 0.009 43.1)" />
                        )}
                    </button>
                    <div className="hidden sm:flex">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `flex gap-2 px-4 py-2 m-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                            }
                        >
                            <p>Otthon</p>
                            <House color="oklch(21.4% 0.009 43.1)" />
                        </NavLink>
                        <NavLink
                            to="/bolygok"
                            className={({ isActive }) =>
                                `flex gap-2 px-4 py-2 m-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                            }
                        >
                            <p>Bolygók</p>
                            <Earth color="oklch(21.4% 0.009 43.1)" />
                        </NavLink>
                        <NavLink
                            to="/ujbolygo"
                            className={({ isActive }) =>
                                `flex gap-2 px-4 py-2 m-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                            }
                        >
                            <p>Hozzáadás</p>
                            <CirclePlus color="oklch(21.4% 0.009 43.1)" />
                        </NavLink>
                    </div>
                </div>
                <div
                    className={`flex flex-col absolute top-full bg-emerald-200 w-screen sm:hidden ${open ? "" : "hidden"}`}
                >
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `flex gap-2 px-4 py-2 mb-2 mx-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                        }
                    >
                        <p>Otthon</p>
                        <House color="oklch(21.4% 0.009 43.1)" />
                    </NavLink>
                    <NavLink
                        to="/bolygok"
                        className={({ isActive }) =>
                            `flex gap-2 px-4 py-2 mb-2 mx-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                        }
                    >
                        <p>Bolygók</p>
                        <Earth color="oklch(21.4% 0.009 43.1)" />
                    </NavLink>
                    <NavLink
                        to="/ujbolygo"
                        className={({ isActive }) =>
                            `flex gap-2 px-4 py-2 mb-2 mx-2 rounded-md hover:bg-emerald-300 ${isActive ? "bg-emerald-300" : ""}`
                        }
                    >
                        <p>Hozzáadás</p>
                        <CirclePlus color="oklch(21.4% 0.009 43.1)" />
                    </NavLink>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
