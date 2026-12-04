import { useState } from "react";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext.jsx";

export default function Nav() {
    const [showSearch, setShowSearch] = useState(false);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();
    const { user, logout } = useAuth();

    function togglesearch() {
        setShowSearch(prev => !prev);
    }

    function handleSearch(e) {
        e.preventDefault();

        if (!search.trim()) return;

        navigate(`/shop?search=${encodeURIComponent(search.trim())}`);
        setShowSearch(false);
    }

    function handleLogout() {
        logout();
        navigate("/login");
    }

    return (
        <header>
            <div className="nav-bar">

                <div className="shop-title">
                    <p>StyleOne</p>
                </div>

                <div className="info-menu">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/shop">Shop</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                </div>

                <div className="menu-icons">
                    <button
                        type="button"
                        onClick={togglesearch}
                        aria-label="Toggle product search"
                    >
                        <FaSearch />
                    </button>

                    {showSearch && (
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Search your products"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </form>
                    )}

                    {user ? (
                        <div className="user-menu">
                            <FaUser />
                            <span>{user.username}</span>

                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    ) : (
                        <NavLink to="/login">
                            <FaUser />
                            Login
                        </NavLink>
                    )}

                    <NavLink to="/cart" className="cart-link">
                        <FaShoppingCart />
                        Cart
                    </NavLink>
                </div>

            </div>
        </header>
    );
}