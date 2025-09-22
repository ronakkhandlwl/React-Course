import { Link } from 'react-router';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import './header.css';

export function Header({ cart }) {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    let totalQuantity = 0;
    cart.forEach(item => {
        totalQuantity += item.quantity;
    });

    function handleSearchClick() {
        navigate('/?search=' + searchQuery);
    }

    return (
        <>
            <div className="header">
                <div className="left-section">
                    <Link to="/" className="header-link">
                        <img className="logo"
                            src="images/logo-white.png" />
                        <img className="mobile-logo"
                            src="images/mobile-logo-white.png" />
                    </Link>
                </div>

                <div className="middle-section">
                    <input 
                        className="search-bar"
                        type="text"
                        placeholder="Search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)} />

                    <button className="search-button" onClick={handleSearchClick}>
                        <img className="search-icon" src="images/icons/search-icon.png" />
                    </button>
                </div>

                <div className="right-section">
                    <Link to="/orders" className="orders-link header-link">

                        <span className="orders-text">Orders</span>
                    </Link>

                    <Link to="/checkout" className="cart-link header-link">
                        <img className="cart-icon" src="images/icons/cart-icon.png" />
                        <div className="cart-quantity">{totalQuantity}</div>
                        <div className="cart-text">Cart</div>
                    </Link>
                </div>
            </div>
        </>
    )
}