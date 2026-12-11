const devices = [
    { id: 1, name: "Smart Bulb Philips Hue", type: "Освітлення", price: 1200 },
    { id: 2, name: "Smart Thermostat Nest", type: "Клімат", price: 5400 },
    { id: 3, name: "TP-Link TL-WR841N", type: "Мережа", price: 750 },
    { id: 4, name: "Arduino Uno Rev3", type: "Контролери", price: 900 }
];

const deviceListContainer = document.getElementById('deviceList');
let displayedDevices = [...devices];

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

renderDevices(displayedDevices);

document.getElementById('searchBtn').addEventListener('click', () => {
    const searchVal = document.getElementById('searchInput').value.toLowerCase();
    displayedDevices = devices.filter(device =>
        device.name.toLowerCase().includes(searchVal)
    );
    renderDevices(displayedDevices);
});

document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('sortSelect').value = 'none';
    displayedDevices = [...devices];
    renderDevices(displayedDevices);
});

document.getElementById('sortSelect').addEventListener('change', (e) => {
    const sortType = e.target.value;
    const sortedArray = [...displayedDevices];

    if (sortType === 'priceAsc') {
        sortedArray.sort((a, b) => a.price - b.price);
    } else if (sortType === 'priceDesc') {
        sortedArray.sort((a, b) => b.price - a.price);
    }

    renderDevices(sortedArray);
});

document.getElementById('calcBtn').addEventListener('click', () => {
    const total = displayedDevices.reduce((accumulator, device) => accumulator + device.price, 0);
    document.getElementById('totalPriceDisplay').textContent = `Всього: ${total} грн`;
});
