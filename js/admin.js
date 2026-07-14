// Admin Panel - Manage games

// Authentication check
function checkAdminAccess() {
    const SESSION_KEY = 'adminSession';
    const session = JSON.parse(localStorage.getItem(SESSION_KEY));
    
    if (!session) {
        window.location.href = 'admin-login.html';
        return;
    }

    const now = Date.now();
    
    // Check if session has expired
    if (now > session.expiresAt) {
        localStorage.removeItem(SESSION_KEY);
        window.location.href = 'admin-login.html';
        return;
    }
}

// Logout function
function logoutAdmin() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminSession');
        window.location.href = 'admin-login.html';
    }
}

// Load games from localStorage and display them
let games = [];

function loadGames() {
    games = JSON.parse(localStorage.getItem('games')) || [];
    displayGamesList();
}

function displayGamesList() {
    const gamesList = document.getElementById('gamesList');
    
    if (games.length === 0) {
        gamesList.innerHTML = '<p>No games added yet.</p>';
        return;
    }

    gamesList.innerHTML = '';
    games.forEach((game, index) => {
        const gameItem = document.createElement('div');
        gameItem.className = 'game-item';

        gameItem.innerHTML = `
            <h4>${escapeHtml(game.name)}</h4>
            <p>${escapeHtml(game.description || 'No description')}</p>
            <p class="game-item-path">📁 ${escapeHtml(game.filePath)}</p>
            <button class="btn-delete" onclick="deleteGame(${index})">Delete Game</button>
        `;

        gamesList.appendChild(gameItem);
    });
}

function addGame(event) {
    event.preventDefault();

    const name = document.getElementById('gameName').value.trim();
    const description = document.getElementById('gameDescription').value.trim();
    const filePath = document.getElementById('gameFile').value.trim();
    const icon = document.getElementById('gameIcon').value.trim();

    if (!name || !filePath) {
        alert('Please fill in Game Name and Game File Path!');
        return;
    }

    const newGame = {
        name,
        description,
        filePath,
        icon,
        addedDate: new Date().toLocaleString()
    };

    games.push(newGame);
    localStorage.setItem('games', JSON.stringify(games));

    // Clear form
    document.getElementById('addGameForm').reset();

    displayGamesList();
    alert('Game added successfully!');
}

function deleteGame(index) {
    if (confirm('Are you sure you want to delete this game?')) {
        games.splice(index, 1);
        localStorage.setItem('games', JSON.stringify(games));
        displayGamesList();
    }
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAccess();
    loadGames();
    document.getElementById('addGameForm').addEventListener('submit', addGame);
});
