import React, { useState } from 'react';
import DeviceCard from './DeviceCard';
import PrimaryButton from './PrimaryButton';

const Home = ({ devices }) => {
    const [visibleCount, setVisibleCount] = useState(3);

    const handleViewMore = () => {
        setVisibleCount((prev) => prev + 3);
    };

    return (
        <main className="home">
            <section className="hero">
                <h2>Розумні IoT рішення для вашого дому</h2>
                <p>Керуйте освітленням, кліматом та безпекою з єдиного центру. Найкращі пристрої в одному місці.</p>
            </section>

            <section className="featured-section">
                <div className="device-list">
                    {devices.slice(0, visibleCount).map((device) => (
                        <DeviceCard
                            key={device.id}
                            id={device.id}
                            name={device.name}
                            type={device.type}
                            price={device.price}
                        />
                    ))}
                </div>

                {visibleCount < devices.length && (
                    <div className="view-more-container">
                        <PrimaryButton className="view-more-btn" onClick={handleViewMore}>
                            View more
                        </PrimaryButton>
                    </div>
                )}
            </section>
        </main>
    );
};

export default Home;