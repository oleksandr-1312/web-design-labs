import React from 'react';
import DeviceCard from './DeviceCard';

const initialDevices = [
    { id: 1, name: "Smart Bulb Philips Hue", type: "Освітлення", price: 1200 },
    { id: 2, name: "Smart Thermostat Nest", type: "Клімат", price: 5400 },
    { id: 3, name: "TP-Link TL-WR841N", type: "Мережа", price: 750 },
    { id: 4, name: "Arduino Uno Rev3", type: "Контролери", price: 900 }
];

const Home = () => {
    return (
        <main className="home">
            {/* Вітальний блок (Hero Section) */}
            <section className="hero">
                <h2>Розумні IoT рішення для вашого дому</h2>
                <p>Керуйте освітленням, кліматом та безпекою з єдиного центру. Найкращі пристрої в одному місці.</p>
            </section>
            
            <section className="featured-section">
                <div className="device-list">
                    {initialDevices.map(device => (
                        <DeviceCard 
                            key={device.id} 
                            name={device.name} 
                            type={device.type} 
                            price={device.price} 
                        />
                    ))}
                </div>
                
                <div className="view-more-container">
                    <button className="view-more-btn">View more</button>
                </div>
            </section>
        </main>
    );
};

export default Home;