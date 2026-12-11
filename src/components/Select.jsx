import React from 'react';

const Select = ({ options, value, onChange, defaultOption }) => {
    return (
        <select className="custom-select" value={value} onChange={onChange}>
            {defaultOption && <option value="">{defaultOption}</option>}
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
};

export default Select;