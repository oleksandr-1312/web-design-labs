import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

const Item = ({ devices }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const device = devices.find((item) => item.id === Number(id));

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
                    <PrimaryButton onClick={() => navigate(-1)}>
                        Назад
                    </PrimaryButton>
                </div>
            </div>
        </main>
    );
};

export default Item;