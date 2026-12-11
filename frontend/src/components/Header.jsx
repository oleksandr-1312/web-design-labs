import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Header = () => {
    const totalCount = useSelector((state) =>
        state.cartItems.reduce((sum, item) => sum + item.quantity, 0)
    );

    return (
        <header className="header">
            <div className="header-brand">
                <h1>IoT Shop</h1>
            </div>
            <nav className="nav">
                <Link to="/">Головна</Link>
                <Link to="/catalog">Каталог</Link>
                <Link to="/cart">Кошик ({totalCount})</Link>
            </nav>
        </header>
    );
};

export default Header;