# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Live Server
1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Search for "Live Server"
4. Click Install (by Ritwick Dey)

### Step 2: Start Your Website
1. In VS Code, right-click on `index.html`
2. Select **"Open with Live Server"**
3. Your browser opens automatically!

### Step 3: Login & Add Your First Game
1. Click **"🔐 Admin Panel"** button (top right)
2. Enter password: `admin123`
3. Fill in the game form:
   - Game Name: `Snake Game` (or any name)
   - Description: `A classic snake game`
   - Game File Path: `games/snake/index.html`
   - Icon/Thumbnail: Leave blank (optional)
4. Click **"Add Game"**
5. Go back to main page - your game appears!

### Try Fullscreen Mode
- Click "Play Game" to open the Snake game
- Click the **"⛶ Fullscreen"** button for immersive play
- On mobile: Swipe to control the snake!

## 📁 Project Files Explained

| File | Purpose |
|------|---------|
| `index.html` | Main page where games are displayed |
| `admin.html` | Admin panel to add/remove games |
| `css/style.css` | All styling and colors |
| `js/app.js` | Logic for displaying games |
| `js/admin.js` | Logic for admin panel |
| `games/` | Folder where all your games go |
| `games/snake/` | Example game (Snake) |

## 🎮 Adding Your Own Games

### Quick Example: Create a Simple Game

1. Create folder: `games/mygame/`
2. Create file: `games/mygame/index.html`
3. Add this code:

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Game</title>
    <style>
        body { font-family: Arial; text-align: center; padding: 40px; }
        button { padding: 10px 20px; font-size: 16px; }
    </style>
</head>
<body>
    <h1>🎯 My Awesome Game</h1>
    <p>Your game content here!</p>
    <button onclick="location.href='../../index.html'">Back</button>
</body>
</html>
```

4. Go to Admin Panel
5. Add game with path: `games/mygame/index.html`

## 💾 Storing Games

Games are automatically saved in your browser's memory (localStorage). They stay even after closing the browser.

**To see stored games:**
- Press F12 → Console
- Paste: `JSON.parse(localStorage.getItem('games'))`

## 🎨 Customize Colors

Edit `css/style.css` to change colors:

Find this line:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

Change to your colors (use any hex code):
```css
background: linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%);
```

## 🐛 Common Issues

**Issue:** Games not showing
- Solution: Make sure you're using Live Server (not File → Open)

**Issue:** File path error
- Solution: Check path format: `games/foldername/index.html`

**Issue:** Data disappeared after restart
- Solution: Close Live Server properly, restart it

## 📚 More Complex Games

You can add any HTML/CSS/JavaScript game:
- Canvas games (Snake, Pong, etc.)
- Board games (Chess, Checkers)
- Puzzle games
- Card games
- Interactive experiences

## ✅ Checklist

- [ ] Install Live Server extension
- [ ] Open index.html with Live Server
- [ ] Visit admin.html
- [ ] Add the Snake game (games/snake/index.html)
- [ ] See it on main page
- [ ] Try clicking "Play Game"
- [ ] Create your own game folder
- [ ] Add your own game via admin panel

---

**You're all set!** Start adding games and customizing your website! 🎮
