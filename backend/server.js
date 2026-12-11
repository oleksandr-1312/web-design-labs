const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let devices = [
    {
        id: 1,
        name: "Smart Bulb Philips Hue",
        type: "Освітлення",
        brand: "Philips",
        price: 1200,
        description: "Розумна LED-лампа з підтримкою 16 млн кольорів та керуванням через Wi-Fi і голосових асистентів."
    },
    {
        id: 2,
        name: "Smart Thermostat Nest",
        type: "Клімат",
        brand: "Google",
        price: 5400,
        description: "Термостат, який автоматично адаптується до вашого розкладу та допомагає економити електроенергію."
    },
    {
        id: 3,
        name: "TP-Link TL-WR841N",
        type: "Мережа",
        brand: "TP-Link",
        price: 750,
        description: "Надійний бездротовий маршрутизатор для стабільного підключення домашніх IoT-пристроїв."
    },
    {
        id: 4,
        name: "Arduino Uno Rev3",
        type: "Контролери",
        brand: "Arduino",
        price: 900,
        description: "Популярна плата на базі мікроконтролера ATmega328P для створення власних IoT-проєктів."
    },
    {
        id: 5,
        name: "Xiaomi Mi Smart Plug",
        type: "Освітлення",
        brand: "Xiaomi",
        price: 650,
        description: "Розумна розетка з таймером, моніторингом споживання енергії та дистанційним вимкненням."
    },
    {
        id: 6,
        name: "ESP32 DevKit V1",
        type: "Контролери",
        brand: "Espressif",
        price: 350,
        description: "Потужний мікроконтролер із вбудованими модулями Wi-Fi та Bluetooth для розумного дому."
    }
];

app.get('/devices', (req, res) => {
    const { type, brand, search, sort } = req.query;

    let result = [...devices];

    if (type) {
        result = result.filter((d) => d.type === type);
    }

    if (brand) {
        result = result.filter((d) => d.brand === brand);
    }

    if (search) {
        const query = search.toLowerCase();
        result = result.filter(
            (d) =>
                d.name.toLowerCase().includes(query) ||
                d.type.toLowerCase().includes(query) ||
                (d.brand && d.brand.toLowerCase().includes(query))
        );
    }

    if (sort === 'priceAsc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sort === 'priceDesc') {
        result.sort((a, b) => b.price - a.price);
    }

    setTimeout(() => {
        res.json(result);
    }, 500);
});

// 2.сторінка Item
app.get('/devices/:id', (req, res) => {
    const device = devices.find((d) => d.id === Number(req.params.id));

    if (!device) {
        return res.status(404).json({ message: 'Пристрій не знайдено' });
    }

    setTimeout(() => {
        res.json(device);
    }, 300);
});

app.post('/devices', (req, res) => {
    const { name, type, brand, price, description } = req.body;

    if (!name || !type || price === undefined) {
        return res.status(400).json({ message: 'Поля name, type та price є обов’язковими' });
    }

    const newDevice = {
        id: Date.now(),
        name,
        type,
        brand: brand || 'Інший',
        price: Number(price),
        description: description || ''
    };

    devices.push(newDevice);
    res.status(201).json(newDevice);
});

app.put('/devices/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = devices.findIndex((d) => d.id === id);

    if (index === -1) {
        return res.status(404).json({ message: 'Пристрій не знайдено' });
    }

    const { name, type, brand, price, description } = req.body;

    devices[index] = {
        ...devices[index],
        ...(name !== undefined && { name }),
        ...(type !== undefined && { type }),
        ...(brand !== undefined && { brand }),
        ...(price !== undefined && { price: Number(price) }),
        ...(description !== undefined && { description })
    };

    res.json(devices[index]);
});

app.delete('/devices/:id', (req, res) => {
    const id = Number(req.params.id);
    const exists = devices.some((d) => d.id === id);

    if (!exists) {
        return res.status(404).json({ message: 'Пристрій не знайдено' });
    }

    devices = devices.filter((d) => d.id !== id);
    res.json({ message: 'Пристрій видалено', id });
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});