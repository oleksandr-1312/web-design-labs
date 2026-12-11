import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Catalog from './components/Catalog';
import Item from './components/Item';
import Footer from './components/Footer';
import { initialDevices } from './data';
import './App.css';

const App = () => {
    const [devices] = useState(initialDevices);

    return (
        <Router>
            <div className="app-wrapper">
                <Header />
                <Routes>
                    <Route path="/" element={<Home devices={devices} />} />
                    <Route path="/catalog" element={<Catalog devices={devices} />} />
                    <Route path="/item/:id" element={<Item devices={devices} />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
};

export default App;