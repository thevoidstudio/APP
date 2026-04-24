# 🥛 Milk Quest 3D - A SRB2-Style 3D Platformer

A fast-paced, momentum-based 3D platformer where you collect milk bottles across dynamic platforms!

## 🎮 Game Features

- **Fast-Paced Platforming** - SRB2-inspired momentum physics
- **Free-Look Camera** - Full mouse control with smooth camera movement
- **Milk Collection** - Collect bobbing milk bottles scattered across levels
- **Multiple Platforms** - Challenging jump sequences and precision platforming
- **Dynamic Animations** - Milk bottles bob and rotate as you approach them

## 🎮 Controls

| Action | Input |
|--------|-------|
| Move | WASD or Arrow Keys |
| Jump | Space |
| Look Around | Mouse |
| Toggle Mouse Capture | ESC |

## 📁 Project Structure

```
Milk Quest 3D/
├── scripts/
│   ├── player/
│   │   ├── player.gd       # Player movement & physics
│   │   └── camera.gd       # Free-look camera system
│   ├── items/
│   │   └── milk.gd         # Milk collectible behavior
│   └── levels/
│       └── level.gd        # Level manager & UI
├── scenes/
│   ├── player/
│   │   └── player.tscn     # Player character scene
│   ├── items/
│   │   └── milk.tscn       # Milk item scene
│   └── levels/
│       └── level1.tscn     # First level
├── project.godot           # Project configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Requirements
- Godot Engine 4.0 or higher
- A game-capable computer with 3D graphics support

### Running the Game

1. **Clone or download the project**
2. **Open the project folder in Godot Engine**
3. **Press F5 or click the Play button** to start the game
4. **Collect all the milk bottles** on the starter level

## 🎮 Gameplay Tips

- Use **smooth movements** to maintain momentum while jumping
- **Air control** is limited but responsive - plan your jumps
- Each milk bottle **bobs and rotates** to help you spot it
- Try to **collect milk quickly** - challenge yourself with speedruns!

## 🛠️ How to Expand

### Adding New Levels
1. Duplicate `scenes/levels/level1.tscn`
2. Design new platforms using CSGBox3D nodes
3. Place milk items using the `Milk` scene
4. Update the level manager script if needed

### Adding New Features
- **Enemies**: Create new scripts extending `Area3D` or `CharacterBody3D`
- **Power-ups**: Follow the milk item pattern for collectible logic
- **Boss Battles**: Design arena platforms and enemy AI
- **Story**: Add dialogue and narrative sequences

### Physics Tuning
Edit these values in `scripts/player/player.gd`:
- `SPEED` - Maximum movement speed
- `ACCELERATION` - How quickly you reach max speed
- `JUMP_FORCE` - Height of jumps
- `GRAVITY` - Downward acceleration

## 📊 Technical Details

### Physics System
- Uses Godot's built-in `CharacterBody3D` for player movement
- Momentum-based acceleration for smooth, responsive controls
- Separate ground and air acceleration for skill-based gameplay

### Camera System
- Mouse-based free-look with smooth rotation
- View angle clamping to prevent over-rotation
- Mouse capture toggling for seamless UX

### Collectible System
- Area3D-based detection for milk bottles
- Signal-based communication for clean architecture
- Automatic despawning when collected

## 🎨 Art & Sound

The current version uses procedural geometry. Future versions can include:
- Custom 3D models for the player character
- Milk bottle models with textures
- SFX for jumping, collecting, and level completion
- Background music and ambient sounds

## 🐛 Known Issues & TODO

- [ ] Add sound effects
- [ ] Create custom 3D models
- [ ] Add level progression system
- [ ] Implement difficulty settings
- [ ] Add tutorial level
- [ ] Create multiple themed levels
- [ ] Add leaderboard/timer system
- [ ] Implement enemy AI
- [ ] Add boss battles

## 📝 License

This project is open source and available under the MIT License.

---

**Made with ❤️ and 🥛 in Godot Engine**
