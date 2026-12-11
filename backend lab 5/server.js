const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let devices = [
    { id: 1, name: "Smart Bulb Philips Hue", type: "Освітлення", price: 1200 },
    { id: 2, name: "Smart Thermostat Nest", type: "Клімат", price: 5400 }
];


app.get('/devices', (req, res) => {
    let result = [...devices]; 

    if (req.query.search) {
        const searchTxt = req.query.search.toLowerCase();
        result = result.filter(device => 
            device.name.toLowerCase().includes(searchTxt)
        );
    }

    if (req.query.sort === 'priceAsc') {
        result.sort((a, b) => a.price - b.price);
    } else if (req.query.sort === 'priceDesc') {
        result.sort((a, b) => b.price - a.price);
    }

    res.json(result);
});

app.post('/devices', (req, res) => {
    const newDevice = req.body;
    newDevice.id = Date.now();
    
    devices.push(newDevice);
    
    res.status(201).json(newDevice); 
});

app.delete('/devices/:id', (req, res) => {
    const id = Number(req.params.id);
    devices = devices.filter(device => device.id !== id);
    res.json({ message: 'Пристрій видалено' });
});

app.put('/devices/:id', (req, res) => {
    const id = Number(req.params.id);
    const updatedData = req.body;

    devices = devices.map(device => {
        if (device.id === id) {
            return { ...device, ...updatedData };
        }
        return device;
    });

    res.json({ message: 'Пристрій оновлено' });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Бекенд сервер запущено на http://localhost:${PORT}`);
});