import { NavLink } from 'react-router';
import { House, Earth, CirclePlus } from 'lucide-react';

function Navbar() {
    return (
        <nav className='flex justify-start items-center'>
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `px-4 py-2 hover:bg-taupe-200 flex gap-2 justify-center items-center ${isActive ? 'bg-taupe-200' : ''}`
                }
                end
            >
                <p>Home</p>
                <House color='oklch(21.4% 0.009 43.1)' />
            </NavLink>
            <NavLink
                to="/bolygok"
                className={({ isActive }) =>
                    `px-4 py-2 hover:bg-taupe-200 flex gap-2 justify-center items-center ${isActive ? 'bg-taupe-200' : ''}`
                }
                end
            >
                <p>Bolygók</p>
                <Earth color='oklch(21.4% 0.009 43.1)' />
            </NavLink>
            <NavLink
                to="/ujbolygo"
                className={({ isActive }) =>
                    `px-4 py-2 hover:bg-taupe-200 flex gap-2 justify-center items-center ${isActive ? 'bg-taupe-200' : ''}`
                }
                end
            >
                <p>Hozzáadás</p>
                <CirclePlus color='oklch(21.4% 0.009 43.1)' />
            </NavLink>
        </nav>
    );
}

export default Navbar;
