import React from 'react';
import DeviceCard from './DeviceCard';

const Catalog = ({ devices }) => {
    return (
        <main className="catalog">
            <h2>Каталог пристроїв</h2>

            <div className="device-list">
                {devices.map((device) => (
                    <DeviceCard
                        key={device.id}
                        id={device.id}
                        name={device.name}
                        type={device.type}
                        price={device.price}
                    />
                ))}
            </div>
        </main>
    );
};

export default Catalog;
