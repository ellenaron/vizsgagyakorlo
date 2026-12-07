import { NavLink } from "react-router";
import { House, Earth, CirclePlus, X, Menu } from "lucide-react";
import { useState } from "react";

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <nav className="z-50 flex flex-col justify-center items-start relative">
                <div className="flex w-full">
                    <button
                        onClick={(e) => setOpen(!open)}
                        className="p-2 m-2 rounded-md md:hidden hover:text-violet-600"
                    >
                        {open ? <X /> : <Menu />}
                    </button>
                    <div className="hidden md:flex justify-center items-center w-full">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                            }
                        >
                            Kezdőlap
                        </NavLink>
                        <NavLink
                            to="/bolygok"
                            className={({ isActive }) =>
                                `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                            }
                        >
                            A naprendszer égitestei
                        </NavLink>
                        <NavLink
                            to="/ujbolygo"
                            className={({ isActive }) =>
                                `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                            }
                        >
                            Új égitest feltöltése
                        </NavLink>
                        <NavLink
                            to="/torles"
                            className={({ isActive }) =>
                                `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                            }
                        >
                            Égitest törlése
                        </NavLink>
                    </div>
                </div>
                <div
                    className={`flex flex-col absolute top-full bg-sky-200 w-screen md:hidden ${open ? "" : "hidden"}`}
                >
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                        }
                    >
                        Kezdőlap
                    </NavLink>
                    <NavLink
                        to="/bolygok"
                        className={({ isActive }) =>
                            `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                        }
                    >
                        A naprendszer égitestei
                    </NavLink>
                    <NavLink
                        to="/ujbolygo"
                        className={({ isActive }) =>
                            `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                        }
                    >
                        Új égitest feltöltése
                    </NavLink>
                    <NavLink
                        to="/torles"
                        className={({ isActive }) =>
                            `px-4 py-2 m-2 hover:text-violet-600 ${isActive ? "text-violet-600" : ""}`
                        }
                    >
                        Égitest törlése
                    </NavLink>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
