import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router';
import './header.css';

export function Header({ cart, setSearchWord }) {
    const [text, setText] = useState('');
    const navigate = useNavigate();

    let totalQuantity = 0;
    cart.forEach((cartItem) => {
        totalQuantity += cartItem.quantity;
    });

    const handleSearch = () => {
        if (text.trim() === '') return;
        setSearchWord(text);
        setText('');
        navigate('/search');
    };

    return (
        <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link">
                    <p className="logo">
                        <span className="logo-pixel">Pixel</span>
                        <span className="logo-store"> Store</span>
                    </p>
                    <p className="mobile-logo">P</p>
                </NavLink>
            </div>

            <div className="middle-section">
                <input
                    className="search-bar"
                    type="text"
                    placeholder="Search"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSearch();
                        }
                    }}
                />

                <button
                    className="search-button"
                    onClick={handleSearch}
                >
                    <img loading="lazy" decoding="async" className="search-icon" src="images/icons/search-icon.png" />
                </button>
            </div>

            <div className="right-section">
                <NavLink className="orders-link header-link" to="/orders">
                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink className="cart-link header-link" to="/checkout">
                    <img loading="lazy" decoding="async" className="cart-icon" src="images/icons/cart-icon.png" />
                    <div className="cart-quantity">{totalQuantity}</div>
                    <div className="cart-text">Cart</div>
                </NavLink>
            </div>
        </div>
    );
}