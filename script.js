// Конфигурация изображений (исправленные ссылки — замените на прямые!)
const tileImages = {
    grass: 'https://ibb.co/Qjprq7f2',
    player1: 'https://ibb.co/Z1HxLCPr',
    player2: 'https://ibb.co/FkL6f8Y9',
    owner1: 'https://ibb.co/cc15vfVY',
    owner2: 'https://ibb.co/HD0rkKGW',
    owner3: 'https://ibb.co/9HcnWLQL',
    owner4: 'https://ibb.co/svr7dYpk'
};

// Промокоды для разблокировки
const promoCodes = {
    'KliksurLLM': 'owner1',
    'VokiLLM': 'owner2',
    'KitaK': 'owner3',
    'RedAI': 'owner4'
};

let activeTile = 'grass';
const gridSize = 20;
const gameGrid = document.getElementById('game-grid');

// Инициализация
window.onload = function() {
    createGrid();
    showPromoModal(); // Показываем окно промокода при загрузке
};

// Показать модальное окно
function showPromoModal() {
    document.getElementById('promo-modal').style.display = 'flex';
}

// Проверить промокод
function checkPromo() {
    const input = document.getElementById('promo-input').value.trim();
    const messageEl = document.getElementById('promo-message');
    
    if (promoCodes[input]) {
        const ownerType = promoCodes[input];
        document.getElementById(`${ownerType}-btn`).style.display = 'inline-block';
        messageEl.textContent = 'Промокод активирован! Владелец разблокирован.';
        messageEl.style.color = 'green';
        setTimeout(() => {
            document.getElementById('promo-modal').style.display = 'none';
            document.getElementById('promo-input').value = '';
            messageEl.textContent = '';
        }, 1500);
    } else {
        messageEl.textContent = 'Неверный промокод!';
        messageEl.style.color = 'red';
    }
}

// Создаём игровое поле
function createGrid() {
    gameGrid.innerHTML = '';
    for (let i = 0; i < gridSize * gridSize; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.dataset.type = 'empty';
        tile.onclick = () => placeTile(tile);
        gameGrid.appendChild(tile);
    }
}

// Устанавливаем активный элемент
function setActiveTile(type) {
    activeTile = type;
    console.log('Выбран элемент:', type);
}

// Размещаем элемент на поле
function placeTile(tile) {
    tile.dataset.type = activeTile;
    tile.style.backgroundImage = `url(${tileImages[activeTile]})`;
    tile.style.backgroundSize = 'cover';
}

// Сохранить сервер локально
function saveServerLocally(serverName) {
    const tiles = document.querySelectorAll('.tile');
    const buildData = Array.from(tiles).map(tile => tile.dataset.type);
    const serverData = {
        name: serverName,
        gridSize: 20,
        buildData: buildData
    };
    localStorage.setItem(`server_${serverName}`, JSON.stringify(serverData));
    alert(`Сервер "${serverName}" сохранён локально!`);
}

// Загрузить сервер из localStorage
function loadServerLocally(serverName) {
    const savedServer = JSON.parse(localStorage.getItem(`server_${serverName}`));
    if (savedServer) {
        loadBuildFromData(savedServer.buildData);
        alert(`Сервер "${serverName}" загружен!`);
    } else {
        alert('Сервер не найден!');
    }
}

// Вспомогательная функция для загрузки данных на поле
function loadBuildFromData(buildData) {
    const tiles = document.querySelectorAll('.tile');
    buildData.forEach((type, index) => {
        const tile = tiles[index];
        tile.dataset.type = type;
        if (type !== 'empty') {
            tile.style.backgroundImage = `url(${tileImages[type]})`;
            tile.style.backgroundSize = 'cover';
        } else {
            tile.style.backgroundImage = 'none';
        }
    });
}
