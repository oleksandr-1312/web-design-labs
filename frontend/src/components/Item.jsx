import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PrimaryButton from './PrimaryButton';
import Loader from './Loader';
import { getDeviceById } from '../api';
import { addToCart } from '../redux/actions';

const Item = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [device, setDevice] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [addedMessage, setAddedMessage] = useState(false);

    useEffect(() => {
        const fetchDevice = async () => {
            setIsLoading(true);
            try {
                const data = await getDeviceById(id);
                setDevice(data);
            } catch (error) {
                console.error('Помилка завантаження товару:', error);
                setDevice(null);
            } finally {
                setIsLoading(false);
            }
        };

        fetchDevice();
    }, [id]);

    const handleAddToCart = () => {
        if (!device) return;
        dispatch(addToCart(device));
        setAddedMessage(true);
        setTimeout(() => setAddedMessage(false), 1500);
    };

    if (isLoading) {
        return (
            <main className="item-page">
                <Loader />
            </main>
        );
    }

    if (!device) {
        return (
            <main className="item-page">
                <h2>Пристрій не знайдено</h2>
                <PrimaryButton onClick={() => navigate('/catalog')}>
                    Повернутися до каталогу
                </PrimaryButton>
            </main>
        );
    }

    return (
        <main className="item-page">
            <div className="item-card-full">
                <h2>{device.name}</h2>
                <p className="item-meta">
                    <strong>Категорія:</strong> {device.type} | <strong>Бренд:</strong> {device.brand}
                </p>
                <p className="item-description">{device.description}</p>
                <p className="item-price">{device.price} грн</p>

                <div className="item-actions">
                    <PrimaryButton onClick={handleAddToCart}>
                        Додати до кошика
                    </PrimaryButton>
                    <PrimaryButton onClick={() => navigate(-1)}>
                        Назад
                    </PrimaryButton>
                </div>

                {addedMessage && (
                    <p className="added-notice">Додано до кошика!</p>
                )}
            </div>
        </main>
    );
};

export default Item;