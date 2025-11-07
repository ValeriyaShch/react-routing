import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import Button from "../../common/Button/Button";
import Logo from "./components/Logo/Logo";

import { LOGIN_TEXT } from "../../constants";

import "./header.css";

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState<{ name: string } | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const isAuthPage =
        location.pathname === "/login" || location.pathname === "/registration";

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        setToken(storedToken);

        if (storedToken && storedUser) {
            try {
                const userData = JSON.parse(storedUser);
                setUser(userData);
            } catch (error) {
                setUser({ name: "John" });
            }
        } else {
            setUser(null);
        }
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null);
        setUser(null);
        navigate("/login");
    };

    const handleLoginClick = () => {
        navigate("/login");
    };

    return (
        <header className="header">
            <Logo />
            {!isAuthPage && (
                <div className="header-user-info">
                    {token ? (
                        <>
                            {user?.name && (
                                <span className="user-name">{user.name}</span>
                            )}
                            <Button
                                buttonText="LOGOUT"
                                className="primary-button"
                                onClick={handleLogout}
                            />
                        </>
                    ) : (
                        <Button
                            buttonText={LOGIN_TEXT}
                            className="primary-button"
                            onClick={handleLoginClick}
                        />
                    )}
                </div>
            )}
        </header>
    );
}

export default Header;
