import React from 'react';
import { useNavigate } from 'react-router-dom';
import DeviceCard from './DeviceCard';
import PrimaryButton from './PrimaryButton';

const Home = ({ devices }) => {
    const navigate = useNavigate();

    return (
        <main className="home">
            <section className="hero">
                <h2>Розумні IoT рішення для вашого дому</h2>
                <p>Керуйте освітленням, кліматом та безпекою з єдиного центру. Найкращі пристрої в одному місці.</p>
            </section>

            <section className="featured-section">
                <div className="device-list">
                    {devices.slice(0, 3).map((device) => (
                        <DeviceCard
                            key={device.id}
                            id={device.id}
                            name={device.name}
                            type={device.type}
                            price={device.price}
                        />
                    ))}
                </div>

                <div className="view-more-container">
                    <PrimaryButton className="view-more-btn" onClick={() => navigate('/catalog')}>
                        Перейти до каталогу
                    </PrimaryButton>
                </div>
            </section>
        </main>
    );
};

export default Home;
