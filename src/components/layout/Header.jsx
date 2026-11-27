import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import "./Header.css";
import { Link } from "react-router-dom";

export default function Header() {
    const [isHidden, setIsHidden] = useState(false);
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((currentTheme) =>
            currentTheme === "dark" ? "light" : "dark"
        );
    };

    return (
        <>
            <header className={`header ${isHidden ? "header-hidden" : ""}`}>
                <div className="header-content">
                    <Link to="/" className="site-title">
                        <h2>Fl-Cn</h2>
                    </Link>

                    <div className="header-right">
                        <Navbar />

                        <div className="header-actions">
                            <button
                                className="header-button"
                                type="button"
                                onClick={toggleTheme}
                                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"
                                    } mode`}
                            >
                                {theme === "dark" ? "☀" : "◐"}
                            </button>

                            <button
                                className="header-button"
                                type="button"
                                onClick={() => setIsHidden(true)}
                                aria-label="Hide header"
                            >
                                ↑
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {isHidden && (
                <button
                    className="show-header-button"
                    type="button"
                    onClick={() => setIsHidden(false)}
                    aria-label="Show header"
                >
                    ↓
                </button>
            )}
        </>
    );

}
