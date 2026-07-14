// Load games from localStorage and display them
function loadGames() {
    const gamesContainer = document.getElementById('gamesContainer');
    const games = JSON.parse(localStorage.getItem('games')) || [];

    if (games.length === 0) {
        gamesContainer.innerHTML = '<p class="no-games">No games added yet. Visit the admin panel to add games!</p>';
        return;
    }

    gamesContainer.innerHTML = '';
    games.forEach((game, index) => {
        const gameCard = createGameCard(game, index);
        gamesContainer.appendChild(gameCard);
    });
}

function createGameCard(game, index) {
    const card = document.createElement('div');
    card.className = 'game-card';

    const imageDiv = document.createElement('div');
    imageDiv.className = 'game-image';
    
    if (game.icon && game.icon.trim() !== '') {
        const img = document.createElement('img');
        img.src = game.icon;
        img.alt = game.name;
        img.onerror = function() {
            this.replaceWith(document.createElement('div')).textContent = '🎮';
        };
        imageDiv.appendChild(img);
    } else {
        imageDiv.textContent = '🎮';
    }

    const infoDiv = document.createElement('div');
    infoDiv.className = 'game-info';

    const title = document.createElement('h3');
    title.textContent = game.name;

    const desc = document.createElement('p');
    desc.textContent = game.description || 'Click to play!';

    const playBtn = document.createElement('button');
    playBtn.className = 'game-btn';
    playBtn.textContent = 'Play Game';
    playBtn.onclick = () => playGame(game.filePath);

    infoDiv.appendChild(title);
    infoDiv.appendChild(desc);
    infoDiv.appendChild(playBtn);

    card.appendChild(imageDiv);
    card.appendChild(infoDiv);

    return card;
}

function playGame(filePath) {
    // Open the game in a new window/tab or same window
    window.open(filePath, '_blank');
}

// Load games when page loads
document.addEventListener('DOMContentLoaded', loadGames);
