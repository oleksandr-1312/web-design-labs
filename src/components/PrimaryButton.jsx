import React from 'react';

const PrimaryButton = ({ children, onClick, className = '' }) => {
    return (
        <button className={`primary-btn ${className}`} onClick={onClick}>
            {children}
        </button>
    );
};

export default PrimaryButton;