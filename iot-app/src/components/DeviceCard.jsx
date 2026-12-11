import React from 'react';

const DeviceCard = ({ name, type, price }) => {
    return (
        <div className="card">
            <h3>{name}</h3>
            <p><strong>Категорія:</strong> {type}</p>
            <p><strong>Ціна:</strong> {price} грн</p>
            <button className="view-btn">Переглянути</button>
        </div>
    );
};

export default DeviceCard;

//компонент приймає "props" — властивості, щоб намалювати одну картку