import React, { useState } from "react";

import {
    LayoutDashboard,
    Store,
    Users,
    Star,
    Settings,
    Menu,
    X,
    ChevronDown,
    ChevronRight,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {

    const navigate = useNavigate();
    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const role = user?.role;

    const [isOpen, setIsOpen] = useState(true);

    const [mobileOpen, setMobileOpen] = useState(false);

    const [openDropdown, setOpenDropdown] = useState(null);

    // Logout Function
    const handleLogout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        navigate("/login");
    };

    // Sidebar Menu

    const menuItems = [

        // Admin Dashboard
        ...(role === "Admin" ? [
            {
                label: "Dashboard",
                icon: LayoutDashboard,
                to: "/",
            },
        ] : []),

        // Admin Stores
        ...(role === "Admin" ? [
            {
                label: "Stores",
                icon: Store,

                children: [
                    {
                        label: "Add New Store",
                        to: "/add-store",
                    },

                    {
                        label: "Store List",
                        to: "/store-list",
                    },
                ],
            },
        ] : []),

        // Admin Users
        ...(role === "Admin" ? [
            {
                label: "Users",
                icon: Users,

                children: [
                    {
                        label: "Add Users",
                        to: "/add-normal-users",
                    },

                    {
                        label: "Users",
                        to: "/normal-users",
                    },
                ],
            },
        ] : []),

        // Store Owner Ratings
        ...(role === "StoreOwner" ? [
            {
                label: "Store Ratings",
                icon: Star,

                children: [
                    {
                        label: "Rating List",
                        to: "/store-owner/rating-list",
                    },
                ],
            },
        ] : []),

        // Store Owner Ratings
        ...(role === "User" ? [
            {
                label: "User Stroe Ratings",
                icon: Star,

                children: [
                    {
                        label: "Store Rating",
                        to: "/show-user-store",
                    },
                ],
            },
        ] : []),
        // Common Settings
        {
            label: "Settings",
            icon: Settings,

            children: [
                {
                    label: "Logout",
                    action: handleLogout,
                },
                {
                    label: "Password Update",
                    to: "/update-password",
                },
            ],
        },
    ];
    // Toggle Dropdown
    const toggleDropdown = (label) => {

        if (openDropdown === label) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(label);
        }
    };

    return (
        <>
            {/* Mobile Navbar */}
            <div className="lg:hidden fixed top-0 left-0 right-0 bg-gray-900 text-white flex items-center justify-between px-4 py-4 z-50 shadow-md">
                <h1 className="font-bold text-lg">
                    RetailRank
                </h1>
                <button onClick={() => setMobileOpen(!mobileOpen)}>
                    {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>
            {/* Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 h-screen bg-gray-900 border-r border-gray-800
                    text-white transition-all duration-300 z-40
                    ${isOpen ? "w-64" : "w-20"}
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                `}
            >
                {/* Logo */}
                <div className="flex items-center justify-between px-4 py-5 border-b border-gray-800">

                    <div
                        className={`
                            font-bold text-xl overflow-hidden
                            transition-all duration-300
                            ${isOpen ? "opacity-100 w-auto" : "opacity-0 w-0"}
                        `}
                    >
                        RetailRank
                    </div>

                    {/* Desktop Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="hidden lg:flex p-2 rounded-lg hover:bg-gray-800"
                    >
                        <Menu size={22} />
                    </button>
                </div>
                {/* Menu */}
                <nav className="flex flex-col gap-2 p-4">
                    {menuItems.map((item, index) => (
                        <div key={index}>
                            {/* Menu With Dropdown */}
                            {item.children ? (

                                <div>

                                    {/* Parent Menu */}
                                    <div
                                        onClick={() => toggleDropdown(item.label)}
                                        className="
                                            flex items-center justify-between
                                            px-4 py-3 rounded-xl
                                            cursor-pointer
                                            hover:bg-gray-800
                                            text-gray-300
                                            transition-all duration-300
                                        "
                                    >

                                        <div className="flex items-center gap-3">

                                            <item.icon size={22} />

                                            {isOpen && (
                                                <span>{item.label}</span>
                                            )}

                                        </div>
                                        {isOpen && (
                                            openDropdown === item.label
                                                ? <ChevronDown size={18} />
                                                : <ChevronRight size={18} />
                                        )}
                                    </div>
                                    {/* Dropdown Menu */}
                                    {openDropdown === item.label && isOpen && (
                                        <div className="ml-10 mt-2 flex flex-col gap-2">
                                            {item.children.map((child, childIndex) => (
                                                child.action ? (
                                                    // Logout Button
                                                    <button
                                                        key={childIndex}
                                                        onClick={child.action}
                                                        className="
                                                            w-full text-left
                                                            text-sm px-3 py-2 rounded-lg
                                                            transition-all duration-300
                                                            bg-red-600 text-white hover:bg-red-700
                                                        "
                                                    >
                                                        {child.label}
                                                    </button>
                                                ) : (
                                                    // Navigation Links
                                                    <NavLink
                                                        key={childIndex}
                                                        to={child.to}
                                                        className={({ isActive }) =>
                                                            `
                                                            block text-sm px-3 py-2 rounded-lg
                                                            transition-all duration-300
                                                            ${isActive
                                                                ? "bg-blue-600 text-white"
                                                                : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                                            }
                                                        `
                                                        }
                                                    >
                                                        {child.label}
                                                    </NavLink>

                                                )

                                            ))}

                                        </div>

                                    )}

                                </div>

                            ) : (
                                /* Normal Menu */
                                <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        `
                                        flex items-center gap-3
                                        px-4 py-3 rounded-xl
                                        transition-all duration-300
                                        ${isActive
                                            ? "bg-blue-600 text-white"
                                            : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                        }
                                    `
                                    }
                                >
                                    <item.icon size={22} />
                                    {isOpen && (
                                        <span>{item.label}</span>
                                    )}

                                </NavLink>

                            )}

                        </div>

                    ))}

                </nav>

            </aside>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

        </>
    );
};

export default Sidebar;