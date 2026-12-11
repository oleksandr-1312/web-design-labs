const initialDevices = [
    { id: 1, name: "Smart Bulb Philips Hue", type: "Освітлення", price: 1200 },
    { id: 2, name: "Smart Thermostat Nest", type: "Клімат", price: 5400 },
    { id: 3, name: "TP-Link TL-WR841N", type: "Мережа", price: 750 },
    { id: 4, name: "Arduino Uno Rev3", type: "Контролери", price: 900 }
];

if (!localStorage.getItem('iot_devices')) {
    localStorage.setItem('iot_devices', JSON.stringify(initialDevices));
}

const getDevices = () => JSON.parse(localStorage.getItem('iot_devices'));
const saveDevices = (devices) => localStorage.setItem('iot_devices', JSON.stringify(devices));

const deviceListContainer = document.getElementById('deviceList');

if (deviceListContainer) {
    let currentDevices = getDevices();

    const renderDevices = (devicesToRender) => {
        const htmlString = devicesToRender.map(device => `
            <div class="card">
                <h3>${device.name}</h3>
                <p><strong>Категорія:</strong> ${device.type}</p>
                <p><strong>Ціна:</strong> ${device.price} грн</p>
            </div>
        `).join('');
        
        deviceListContainer.innerHTML = htmlString;
    };

    renderDevices(currentDevices);

    document.getElementById('searchBtn').addEventListener('click', () => {
        const searchVal = document.getElementById('searchInput').value.toLowerCase();
        const filtered = currentDevices.filter(device => 
            device.name.toLowerCase().includes(searchVal)
        );
        renderDevices(filtered);
    });

    document.getElementById('clearBtn').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        renderDevices(currentDevices);
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
        const sortType = e.target.value;
        let sortedArray = [...currentDevices];

        if (sortType === 'priceAsc') {
            sortedArray.sort((a, b) => a.price - b.price);
        } else if (sortType === 'priceDesc') {
            sortedArray.sort((a, b) => b.price - a.price);
        }
        
        renderDevices(sortedArray);
    });

    document.getElementById('calcBtn').addEventListener('click', () => {
        const total = currentDevices.reduce((accumulator, device) => accumulator + device.price, 0);
        document.getElementById('totalPriceDisplay').textContent = `Всього: ${total} грн`;
    });
}

const createForm = document.getElementById('createForm');

if (createForm) {
    createForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameValue = document.getElementById('name').value.trim();
        const typeValue = document.getElementById('type').value.trim();
        const priceValue = Number(document.getElementById('price').value);

        if (priceValue <= 0) {
            alert("Помилка: Ціна повинна бути більшою за нуль");
            return;
        }

        if (nameValue === "" || typeValue === "") {
            alert("Помилка: Заповніть всі текстові поля");
            return;
        }

        const newDevice = {
            id: Date.now(),
            name: nameValue,
            type: typeValue,
            price: priceValue
        };

        const devices = getDevices();
        devices.push(newDevice);
        saveDevices(devices);

        alert("Пристрій додано");
        createForm.reset();
    });
}