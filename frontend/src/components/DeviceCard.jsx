import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';

const DeviceCard = ({ id, name, type, price }) => {
    const navigate = useNavigate();

    return (
        <div className="device-card">
            <h3>{name}</h3>
            <p>Категорія: {type}</p>
            <p className="price">{price} грн</p>
            <PrimaryButton onClick={() => navigate(`/item/${id}`)}>
                View more
            </PrimaryButton>
        </div>
    );
};

export default DeviceCard;