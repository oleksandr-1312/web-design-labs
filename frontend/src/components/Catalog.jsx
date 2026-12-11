import React, { useState, useEffect } from 'react';
import DeviceCard from './DeviceCard';
import Select from './Select';
import PrimaryButton from './PrimaryButton';
import Loader from './Loader';
import { getDevices } from '../api';

const typeOptions = [
    { value: 'Освітлення', label: 'Освітлення' },
    { value: 'Клімат', label: 'Клімат' },
    { value: 'Мережа', label: 'Мережа' },
    { value: 'Контролери', label: 'Контролери' }
];

const brandOptions = [
    { value: 'Philips', label: 'Philips' },
    { value: 'Google', label: 'Google' },
    { value: 'TP-Link', label: 'TP-Link' },
    { value: 'Arduino', label: 'Arduino' },
    { value: 'Xiaomi', label: 'Xiaomi' },
    { value: 'Espressif', label: 'Espressif' }
];

const Catalog = () => {
    const [devices, setDevices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedBrand, setSelectedBrand] = useState('');

    useEffect(() => {
        const fetchDevices = async () => {
            setIsLoading(true);
            try {
                const data = await getDevices({
                    type: selectedType,
                    brand: selectedBrand
                });
                setDevices(data);
            } catch (error) {
                console.error('Помилка завантаження пристроїв:', error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDevices();
    }, [selectedType, selectedBrand]);

    const filteredDevices = devices.filter((device) => {
        const query = searchQuery.toLowerCase();
        return (
            device.name.toLowerCase().includes(query) ||
            device.type.toLowerCase().includes(query) ||
            device.brand.toLowerCase().includes(query) ||
            device.description.toLowerCase().includes(query)
        );
    });

    const resetFilters = () => {
        setSearchQuery('');
        setSelectedType('');
        setSelectedBrand('');
    };

    return (
        <main className="catalog">
            <h2>Каталог пристроїв</h2>

            <div className="filters-bar">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Пошук пристроїв..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />

                <Select
                    options={typeOptions}
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    defaultOption="Усі категорії"
                />

                <Select
                    options={brandOptions}
                    value={selectedBrand}
                    onChange={(e) => setSelectedBrand(e.target.value)}
                    defaultOption="Усі бренди"
                />

                <PrimaryButton onClick={resetFilters}>Скинути</PrimaryButton>
            </div>

            {isLoading ? (
                <Loader />
            ) : filteredDevices.length > 0 ? (
                <div className="device-list">
                    {filteredDevices.map((device) => (
                        <DeviceCard
                            key={device.id}
                            id={device.id}
                            name={device.name}
                            type={device.type}
                            price={device.price}
                        />
                    ))}
                </div>
            ) : (
                <p className="no-results">Пристроїв за вашим запитом не знайдено.</p>
            )}
        </main>
    );
};

export default Catalog;