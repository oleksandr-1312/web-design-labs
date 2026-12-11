import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <h1>Каталог IoT Пристроїв</h1>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/catalog">Catalog</Link>
            </nav>
        </header>
    );
};

export default Header;