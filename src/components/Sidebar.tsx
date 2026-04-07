import { NavLink } from "react-router";
import sidebar from "../data/sidebar";

function Sidebar() {
    return (
        <aside className="h-screen w-64 bg-gray-900 text-gray-100 p-5 flex flex-col">
            {/* Logo / Title */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold tracking-wide">Dashboard</h1>
            </div>

            {/* Menu */}
            <nav className="flex flex-col gap-2">
                {sidebar.map((menu, index) => (
                    <NavLink
                        key={index}
                        to={menu.route}
                        className={({ isActive }: { isActive: boolean }) =>
                            `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${isActive
                                ? "bg-blue-600 text-white shadow-md"
                                : "text-gray-300 hover:bg-gray-800 hover:text-white"
                            }`
                        }
                    >
                        {menu.title}
                    </NavLink>
                ))}
            </nav>

            {/* Optional Footer */}
            <div className="mt-auto pt-6 border-t border-gray-700 text-xs text-gray-400">
                © 2026 Your App
            </div>
        </aside>
    );
}

export default Sidebar;