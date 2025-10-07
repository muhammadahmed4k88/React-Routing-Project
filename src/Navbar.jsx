import React, { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const linkClass =
        "block px-3 py-2 rounded-md font-medium text-gray-700 hover:bg-indigo-100 hover:text-indigo-600 transition";
    const activeClass = "bg-indigo-500 text-white";

    return (
        <nav className="bg-white border-b shadow-sm sticky top-0 z-20">
            <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">

                <h1 className="text-2xl font-bold text-indigo-600">My Website</h1>


                <button
                    className="md:hidden text-2xl"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✖" : "☰"}
                </button>

                <div className="hidden md:flex space-x-4">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        Contact
                    </NavLink>
                </div>
            </div>

            <div
                className={`md:hidden bg-white border-t flex flex-col items-start px-4 py-2 space-y-2 transform transition-all duration-300 ease-in-out origin-top ${menuOpen
                        ? "opacity-100 scale-y-100 max-h-60"
                        : "opacity-0 scale-y-0 max-h-0 overflow-hidden"
                    }`}
            >

            </div>


            {menuOpen && (
                <div className="md:hidden bg-white border-t flex flex-col items-start px-4 py-2 space-y-2">
                    <NavLink
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/about"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        About
                    </NavLink>
                    <NavLink
                        to="/contact"
                        onClick={() => setMenuOpen(false)}
                        className={({ isActive }) =>
                            isActive ? `${linkClass} ${activeClass}` : linkClass
                        }
                    >
                        Contact
                    </NavLink>
                </div>
            )}
        </nav>
    );
}
