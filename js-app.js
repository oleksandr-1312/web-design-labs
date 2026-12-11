const API_URL = 'http://localhost:3000/devices';

const deviceListContainer = document.getElementById('deviceList');

if (deviceListContainer) {
    let currentDevices = [];

    const renderDevices = (devicesToRender) => {
        const htmlString = devicesToRender.map(device => `
            <div class="card">
                <h3>${device.name}</h3>
                <p><strong>Категорія:</strong> ${device.type}</p>
                <p><strong>Ціна:</strong> ${device.price} грн</p>

                <div style="margin-top: 10px;">
                    <button onclick="editDevice(${device.id})" style="background: #ffc107; border: none; padding: 5px; cursor: pointer;">Змінити ціну</button>
                    <button onclick="deleteDevice(${device.id})" style="background: #dc3545; color: white; border: none; padding: 5px; margin-left: 5px; cursor: pointer;">Видалити</button>
                </div>
            </div>
        `).join('');
        
        deviceListContainer.innerHTML = htmlString;
    };

    const fetchDevices = async () => {
        try {
            const searchVal = document.getElementById('searchInput').value.trim();
            const sortVal = document.getElementById('sortSelect').value;

            const url = new URL(API_URL);
            
            if (searchVal) {
                url.searchParams.append('search', searchVal);
            }
            if (sortVal && sortVal !== 'none') {
                url.searchParams.append('sort', sortVal);
            }

            const response = await fetch(url);
            currentDevices = await response.json();
            
            renderDevices(currentDevices);
        } catch (error) {
            console.error("Помилка завантаження пристроїв:", error);
            deviceListContainer.innerHTML = "<p>Помилка з'єднання з сервером.</p>";
        }
    };

    // Завантажуємо пристрої при відкритті сторінки
    fetchDevices();

    // Обробники кнопок (усі запити тепер йдуть на бекенд)
    document.getElementById('searchBtn').addEventListener('click', () => {
        fetchDevices();
    });

    document.getElementById('sortSelect').addEventListener('change', () => {
        fetchDevices();
    });

    document.getElementById('clearBtn').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        document.getElementById('sortSelect').value = 'none';
        fetchDevices();
    });

    document.getElementById('calcBtn').addEventListener('click', () => {
        const total = currentDevices.reduce((accumulator, device) => accumulator + device.price, 0);
        document.getElementById('totalPriceDisplay').textContent = `Всього: ${total} грн`;
    });

    window.deleteDevice = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { 
                method: 'DELETE'
            });
            fetchDevices();
        } catch (error) {
            console.error("Помилка видалення:", error);
        }
    };

    window.editDevice = async (id) => {
        const newPrice = prompt("Введіть нову ціну для цього пристрою:");
    
        if (!newPrice || isNaN(newPrice)) return; 

        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ price: Number(newPrice) })
            });
            fetchDevices();
        } catch (error) {
            console.error("Помилка оновлення:", error);
        }
    };
}

const createForm = document.getElementById('createForm');

if (createForm) {
    createForm.addEventListener('submit', async (e) => {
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
            name: nameValue,
            type: typeValue,
            price: priceValue
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newDevice)
            });

            if (response.ok) {
                alert("Пристрій успішно додано на сервер!");
                createForm.reset();
            } else {
                alert("Помилка при збереженні на сервер");
            }
        } catch (error) {
            console.error("Помилка відправки:", error);
            alert("Немає зв'язку з сервером.");
        }
    });
}