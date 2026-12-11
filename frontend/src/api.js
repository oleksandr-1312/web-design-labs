import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

export const getDevices = async (filters = {}) => {
    const params = {};
    if (filters.type) params.type = filters.type;
    if (filters.brand) params.brand = filters.brand;

    const response = await axios.get(`${BASE_URL}/devices`, { params });
    return response.data;
};

export const getDeviceById = async (id) => {
    const response = await axios.get(`${BASE_URL}/devices/${id}`);
    return response.data;
};