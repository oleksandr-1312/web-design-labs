import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Footer from './components/Footer';
import './App.css'; 

const App = () => {
    return (
        <div className="app-wrapper">
            <Header />
            <Home />
            <Footer />
        </div>
    );
};

export default App;