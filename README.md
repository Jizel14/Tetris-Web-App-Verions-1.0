# 🎮 Tetris Web App - Version 1.0

A modern, feature-rich Tetris game built with Next.js, React, and TypeScript. Features multiplayer support, levels system, gamification, 3D animations, and a sleek futuristic UI.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)
![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react)
![Prisma](https://img.shields.io/badge/Prisma-5.7-2D3748?logo=prisma)

## ✨ Features

### 🎯 Game Modes
- **Individual Mode**: Play solo with 10 progressive levels
- **Multiplayer Mode**: Create rooms, invite friends, and compete in real-time
- **Classic Mode**: Endless gameplay with progressive difficulty

### 🎨 Levels System
- **10 Progressive Levels**: Each with unique challenges and increasing difficulty
- **Level Unlocking**: Complete levels to unlock the next
- **Time Challenges**: Some levels have time limits
- **Rewards**: Earn coins, XP, and unlock themes
- **Level Progress Tracking**: Visual progress indicators

### 👥 Multiplayer Features
- **Room Creation**: Create private or public rooms
- **Room Codes**: Share 6-character codes to invite friends
- **QR Code Support**: Generate QR codes for easy room joining
- **Guest Access**: Join rooms without creating an account
- **Real-time Lobby**: See players, ready status, and room info
- **Host Controls**: Room owner can start games
- **Live Game Sync**: Real-time score and game state updates

### 🏆 Gamification System
- **Missions**: Daily and weekly challenges
- **Achievements**: Unlock achievements for various accomplishments
- **XP System**: Earn experience points and level up
- **Ranking System**: 8 ranks from Beginner to Grandmaster
- **Coins & Rewards**: Earn currency for completing challenges
- **Statistics Tracking**: Track scores, lines, games, wins, and losses

### 🎬 Animations & Effects
- **3D Avatar Animations**: Celebratory 3D effects for line clears
- **Battle Effects**: Particle effects for combos and special moves
- **Screen Shake**: Impact effects for dramatic moments
- **Combo Effects**: Visual feedback for combo chains
- **Line Clear Animations**: Smooth particle explosions
- **Level Transitions**: Animated transitions between levels

### 🔐 Authentication & User Management
- **User Registration**: Create accounts with email and username
- **Secure Login**: JWT-based authentication with HTTP-only cookies
- **User Profiles**: Track stats, achievements, and progress
- **Session Management**: Persistent login sessions

### 🎨 Modern UI/UX
- **Futuristic Design**: Neon effects, glowing borders, animated backgrounds
- **Ghost Cursor**: Custom cursor effect
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Dark Theme**: Easy on the eyes
- **Smooth Animations**: 60fps gameplay with Framer Motion
- **Interactive Elements**: Hover effects, transitions, and feedback

### 🎮 Game Features
- **Ghost Piece Preview**: See where your piece will land
- **Hold Feature**: Save a piece for later use
- **Next Piece Preview**: See upcoming pieces
- **Pause/Resume**: Full game state management
- **Leave Game**: Safe exit with confirmation
- **Keyboard Controls**: Full keyboard support
- **Touch Controls**: Mobile-friendly touch gestures

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- SQLite (included with Prisma)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Jizel-ziadi/Tetris-Web-AppVersion-1.0.git
   cd Tetris-Web-AppVersion-1.0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="file:./prisma/dev.db"
   
   # JWT Secret (change in production)
   JWT_SECRET="your-super-secret-jwt-key-change-in-production"
   
   # Next.js
   NODE_ENV="development"
   ```

4. **Initialize database**
   ```bash
   # Generate Prisma Client
   npx prisma generate
   
   # Run migrations
   npx prisma migrate dev --name init
   ```

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
tetris_web/
├── app/
│   ├── api/                    # API routes
│   │   ├── auth/              # Authentication endpoints
│   │   └── rooms/             # Multiplayer room endpoints
│   ├── game/[roomId]/         # Multiplayer game page
│   ├── join/[roomCode]/       # Room join page
│   ├── room/[roomId]/         # Room lobby page
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/
│   ├── animations/            # Animation components
│   │   ├── avatar-3d.tsx
│   │   ├── battle-effects.tsx
│   │   ├── combo-effect.tsx
│   │   └── screen-shake.tsx
│   ├── auth/                  # Authentication components
│   ├── game/                  # Game components
│   ├── gamification/          # Gamification UI
│   ├── levels/                # Level system UI
│   ├── multiplayer/           # Multiplayer components
│   ├── pages/                 # Page components
│   └── welcome/               # Welcome page
├── lib/
│   ├── auth.ts                # Authentication utilities
│   ├── db.ts                  # Database client
│   ├── game/                  # Game logic
│   │   ├── board.ts
│   │   ├── engine.ts
│   │   ├── gamification.ts
│   │   ├── levels.ts
│   │   └── tetromino.ts
│   └── utils/                 # Utility functions
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── migrations/            # Database migrations
└── [config files]
```

## 🎮 How to Play

### Controls

- **Arrow Left/Right**: Move piece horizontally
- **Arrow Down**: Soft drop (faster fall)
- **Arrow Up / X**: Rotate clockwise
- **Z**: Rotate counter-clockwise
- **Space**: Hard drop (instant drop)
- **C**: Hold piece
- **ESC**: Pause/Resume

### Scoring

- **Single Line**: 100 points × current level
- **Double Lines**: 300 points × current level
- **Triple Lines**: 500 points × current level
- **Tetris (4 lines)**: 800 points × current level 🎉
- **Hard Drop Bonus**: 5 points per block dropped

### Multiplayer

1. **Create a Room**: Click "Create Room" from the main menu
2. **Share Room Code**: Share the 6-character code or QR code with friends
3. **Join a Room**: Enter a room code or scan QR code
4. **Get Ready**: Click "Ready" when you're prepared
5. **Start Game**: Host starts the game when players are ready
6. **Compete**: Play and see real-time scores!

## 🛠️ Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **React 18**: UI library
- **Prisma**: ORM for database management
- **SQLite**: Database (can be switched to PostgreSQL)
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **React Three Fiber**: 3D animations
- **Three.js**: 3D graphics
- **JWT**: Authentication
- **bcryptjs**: Password hashing
- **Zustand**: State management

## 📚 Documentation

- **[SETUP.md](./SETUP.md)**: Detailed setup instructions
- **[USER_GUIDE.md](./USER_GUIDE.md)**: User guide and gameplay tips
- **[API_DOCS.md](./API_DOCS.md)**: API documentation
- **[COMPONENT_DOCS.md](./COMPONENT_DOCS.md)**: Component documentation
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)**: Feature implementation details
- **[QUICK_START.md](./QUICK_START.md)**: Quick start guide

## 🌐 Exposing to Internet

To share your local development server over the internet:

1. **Using ngrok** (recommended):
   ```bash
   ngrok http 3000
   ```
   Or use the provided script:
   ```bash
   start-ngrok.bat
   ```

2. **Get the public URL** from ngrok output

3. **Share the URL** with friends to test multiplayer

See [EXPOSE_TO_INTERNET.md](./EXPOSE_TO_INTERNET.md) for detailed instructions.

## 🎯 Features Roadmap

- [x] Individual game mode with levels
- [x] Multiplayer room system
- [x] Authentication system
- [x] Gamification (missions, achievements, XP)
- [x] 3D animations
- [x] QR code room joining
- [x] Guest access
- [ ] WebSocket real-time multiplayer (currently using polling)
- [ ] Leaderboard system
- [ ] Theme customization UI
- [ ] Sound effects and music
- [ ] Mobile app version

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Jizel Ziadi**
- GitHub: [@Jizel-ziadi](https://github.com/Jizel-ziadi)
- Email: ziadijizel26@gmail.com

## 🙏 Acknowledgments

- Inspired by the classic Tetris game
- Built with Next.js, React, and modern web technologies
- Special thanks to the open-source community

## 📞 Support

If you have any questions or issues, please open an issue on GitHub or contact me at ziadijizel26@gmail.com

---

Made with ❤️ using Next.js and React
