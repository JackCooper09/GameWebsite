// Setup Initial Game (Optional)
// Copy this to browser console (F12) to add the Snake game automatically

const initialGames = [
    {
        name: "🐍 Snake Game",
        description: "Classic snake game - eat food to grow, avoid walls and yourself!",
        filePath: "games/snake/index.html",
        icon: "",
        addedDate: new Date().toLocaleString()
    }
];

// Add to localStorage
localStorage.setItem('games', JSON.stringify(initialGames));
console.log("✅ Initial game added! Refresh the page to see changes.");
