import React from 'react';

const Header = () => {
    return (
        <header className="header">
            <h1>Каталог IoT Пристроїв</h1>
            <nav>
                <a href="/">Список пристроїв</a>
                <a href="/create">Додати новий пристрій</a>
            </nav>
        </header>
    );
};

export default Header;