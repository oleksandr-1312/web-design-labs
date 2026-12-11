import React, { useState, useEffect } from 'react';
import DeviceCard from './DeviceCard';
import PrimaryButton from './PrimaryButton';
import Loader from './Loader';
import { getDevices } from '../api';

const Home = () => {
    const [devices, setDevices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [visibleCount, setVisibleCount] = useState(3);

    useEffect(() => {
        const fetchDevices = async () => {
            setIsLoading(true);
            try {
                const data = await getDevices();
                setDevices(data);
            } catch (error) {
                console.error('Помилка завантаження пристроїв:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDevices();
    }, []);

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
                {isLoading ? (
                    <Loader />
                ) : (
                    <>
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
                    </>
                )}
            </section>
        </main>
    );
};

export default Home;