import React, { useEffect, useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import Brightness4Icon from "@mui/icons-material/Brightness4";

const Navbar = () => {
    const [darkTheme, setDarkTheme] = useState(
        localStorage.getItem("darkTheme") === "true" || false
    );

    useEffect(() => {
        if (darkTheme) {
            document.documentElement.classList.add("dark-theme");
        } else {
            document.documentElement.classList.remove("dark-theme");
        }
        localStorage.setItem("darkTheme", darkTheme);
    }, [darkTheme]);

    const toggleTheme = () => setDarkTheme(!darkTheme);
    return (
        <div className="navbar">
            <div className="navbar-left">
                <MenuIcon className="menu-icon" />
                <div className="logo">LOGO</div>
            </div>

            <div className="search-bar">
                <SearchIcon className="search-icon" />
                <input type="text" placeholder="Search..." />
                <button className="theme-toggle-btn" onClick={toggleTheme}>
                    <Brightness4Icon />
                </button>
            </div>

            <div className="navbar-right">
                <NotificationsIcon />
                <HelpOutlineIcon />
                <div className="user-avatar">SR</div>
            </div>
        </div>
    );
};

export default Navbar;