import { NavLink } from "react-router-dom";
import "./Navbar.css";

const pages = [
    { to: "/", label: "Home" },
    { to: "/projects", label: "Projects" },
    { to: "/learning", label: "Learning" },
    { to: "/interests", label: "Interests" },
    { to: "/hobbies", label: "Hobbies" },
];

export default function Navbar() {
    return (
        <nav className="navbar">
            {pages.map((page) => (
                <NavLink
                    key={page.to}
                    to={page.to}
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    {page.label}
                </NavLink>
            ))}
        </nav>
    );
}