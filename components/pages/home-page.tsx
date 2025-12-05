"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { GameBoard } from "@/components/game/game-board";
import { GameHUD } from "@/components/game/game-hud";
import { GameControls } from "@/components/game/game-controls";
import { LineClearAnimation } from "@/components/game/line-clear-animation";
import { Avatar3D } from "@/components/animations/avatar-3d";
import { MainMenu } from "@/components/menu/main-menu";
import { GameOverScreen } from "@/components/menu/game-over-screen";
import { ChatAssistant } from "@/components/chat/chat-assistant";
import { LeaveGameButton } from "@/components/game/leave-game-button";
import { BattleEffects } from "@/components/animations/battle-effects";
import { ScreenShake } from "@/components/animations/screen-shake";
import { AchievementPopup } from "@/components/gamification/achievement-popup";
import { ComboEffect } from "@/components/animations/combo-effect";
import { RoomCodeJoin } from "@/components/multiplayer/room-code-join";
import { RoomCreated } from "@/components/multiplayer/room-created";
import { MultiplayerLobby } from "@/components/multiplayer/multiplayer-lobby";
import { MultiplayerGameScreen } from "@/components/multiplayer/multiplayer-game-screen";
import { LevelSelector } from "@/components/levels/level-selector";
import { LevelProgress } from "@/components/levels/level-progress";
import { LevelCompleteScreen } from "@/components/levels/level-complete-screen";
import { GameEngine } from "@/lib/game/engine";
import { GameState, GameMode } from "@/lib/game/types";
import { Room } from "@/lib/types/user";
import { Level, LEVELS, getUnlockedLevels } from "@/lib/game/levels";

interface HomePageProps {
  user?: any;
}

type ViewState = "menu" | "single-player" | "level-selector" | "level-game" | "level-complete" | "multiplayer-join" | "multiplayer-created" | "multiplayer-lobby" | "multiplayer-game";

export function HomePage({ user }: HomePageProps) {
  const [engine] = useState(() => new GameEngine());
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [viewState, setViewState] = useState<ViewState>("menu");
  const [showChat, setShowChat] = useState(false);
  const [clearedLines, setClearedLines] = useState<number[]>([]);
  const [showLineAnimation, setShowLineAnimation] = useState(false);
  const [show3DAvatar, setShow3DAvatar] = useState(false);
  const [avatarLines, setAvatarLines] = useState(0);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [playerReady, setPlayerReady] = useState(false);
  const [createdRoomCode, setCreatedRoomCode] = useState<string>("");
  const [battleEffect, setBattleEffect] = useState<"lineClear" | "combo" | "levelUp" | "powerUp" | null>(null);
  const [screenShake, setScreenShake] = useState(false);
  const [achievement, setAchievement] = useState<any>(null);
  const [combo, setCombo] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [completedLevelIds, setCompletedLevelIds] = useState<number[]>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("completedLevels");
      return stored ? JSON.parse(stored) : [];
    }
    return [];
  });

  useEffect(() => {
    engine.onStateChange = (state) => setGameState(state);
    engine.onStatsChange = () => {
      // Trigger re-render for stats
      setGameState(engine.state);
      
      // Check for level up (only in classic mode, not LEVEL mode)
      if (engine.mode !== GameMode.LEVEL) {
        const newLevel = Math.floor(engine.stats.lines / 10) + 1;
        if (newLevel > currentLevel) {
          setCurrentLevel(newLevel);
          setBattleEffect("levelUp");
          setAchievement({
            id: "level-up",
            title: "Level Up!",
            description: `Reached level ${newLevel}!`,
            icon: "target",
            color: "from-blue-600 to-cyan-600",
          });
        }
      }
    };
    
    engine.onLevelComplete = (level: Level) => {
      // Mark level as completed
      const newCompleted = [...completedLevelIds, level.id];
      setCompletedLevelIds(newCompleted);
      if (typeof window !== "undefined") {
        localStorage.setItem("completedLevels", JSON.stringify(newCompleted));
      }
      
      // Show level complete screen
      setViewState("level-complete");
    };
    engine.onLinesClear = (lines) => {
      setClearedLines(lines);
      setShowLineAnimation(true);
      
      // Battle effects
      setBattleEffect("lineClear");
      setScreenShake(true);
      setTimeout(() => setScreenShake(false), 500);
      
      // Update combo
      setCombo(prev => {
        const newCombo = prev + 1;
        
        // Combo achievements
        if (newCombo === 5) {
          setTimeout(() => {
            setAchievement({
              id: "combo-master",
              title: "Combo Master!",
              description: `${newCombo} line clears in a row!`,
              icon: "star",
              color: "from-yellow-600 to-orange-600",
            });
          }, 500);
        }
        
        return newCombo;
      });
      
      // Show 3D avatar for 4+ line clears
      if (lines.length >= 4) {
        setAvatarLines(lines.length);
        setShow3DAvatar(true);
        setAchievement({
          id: "tetris",
          title: "TETRIS!",
          description: `Cleared ${lines.length} lines at once!`,
          icon: "trophy",
          color: "from-purple-600 to-pink-600",
        });
      }
    };
    
    // Track piece locks to reset combo when no lines cleared
    let lastLinesCount = engine.stats.lines;
    const checkComboReset = () => {
      if (engine.stats.lines === lastLinesCount && combo > 0) {
        // No lines cleared, reset combo after a delay
        setTimeout(() => setCombo(0), 1500);
      }
      lastLinesCount = engine.stats.lines;
    };
    
    // Check combo reset periodically
    const comboCheckInterval = setInterval(checkComboReset, 500);

    // Game loop
    let lastTime = Date.now();
    const gameLoop = () => {
      const now = Date.now();
      const deltaTime = now - lastTime;
      lastTime = now;

      if (engine.state === GameState.PLAYING) {
        engine.update(deltaTime);
      }

      requestAnimationFrame(gameLoop);
    };
    gameLoop();

    // Keyboard controls
    const handleKeyPress = (e: KeyboardEvent) => {
      if (engine.state !== GameState.PLAYING) return;

      switch (e.key) {
        case "ArrowLeft":
          engine.moveLeft();
          break;
        case "ArrowRight":
          engine.moveRight();
          break;
        case "ArrowDown":
          engine.isSoftDropping = true;
          break;
        case "ArrowUp":
        case "x":
        case "X":
          engine.rotate();
          break;
        case "z":
        case "Z":
          engine.rotateBack();
          break;
        case " ":
          e.preventDefault();
          engine.hardDrop();
          break;
        case "c":
        case "C":
          engine.hold();
          break;
        case "Escape":
          engine.pause();
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        engine.isSoftDropping = false;
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
      window.removeEventListener("keyup", handleKeyUp);
      clearInterval(comboCheckInterval);
    };
  }, [engine, combo, currentLevel]);

  const handleStartGame = (mode: GameMode) => {
    setViewState("single-player");
    engine.start(mode);
  };

  const handleRestart = () => {
    engine.reset();
    setGameState(GameState.MENU);
    setViewState("menu");
  };

  const handleMultiplayer = () => {
    setViewState("multiplayer-join");
  };

  const handleCreateRoom = async () => {
    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = "/login?redirect=/";
      return;
    }

    try {
      const response = await fetch("/api/rooms/create", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        credentials: "include", // Include cookies
        body: JSON.stringify({
          name: `${user?.username}'s Room`,
          maxPlayers: 4,
          gameMode: "classic",
        }),
      });

      if (response.status === 401) {
        // Not authenticated, redirect to login
        window.location.href = "/login?redirect=/";
        return;
      }

      const data = await response.json();
      if (data.room) {
        setCreatedRoomCode(data.room.roomCode);
        setCurrentRoom(data.room);
        setViewState("multiplayer-created");
      } else if (data.error) {
        console.error("Failed to create room:", data.error);
        alert(data.error);
      }
    } catch (error) {
      console.error("Failed to create room:", error);
      alert("Failed to create room. Please try again.");
    }
  };

  const handleJoinRoomByCode = async (roomId: string) => {
    // Room already joined via join-by-code endpoint
    // Just fetch the room details and go to lobby
    try {
      const response = await fetch(`/api/rooms/${roomId}`);
      const data = await response.json();
      if (data.room) {
        setCurrentRoom(data.room);
        setViewState("multiplayer-lobby");
      }
    } catch (error) {
      console.error("Failed to fetch room:", error);
    }
  };

  const handleGoToLobby = () => {
    if (currentRoom) {
      setViewState("multiplayer-lobby");
    }
  };

  const handleStartMultiplayerGame = () => {
    if (currentRoom) {
      setViewState("multiplayer-game");
    }
  };

  const handleLeaveRoom = () => {
    setCurrentRoom(null);
    setViewState("multiplayer-rooms");
    setPlayerReady(false);
  };

  const handleToggleReady = () => {
    setPlayerReady(!playerReady);
  };

  const handleMultiplayerGameEnd = (results: any) => {
    // Handle game end, show results
    setViewState("multiplayer-rooms");
    setCurrentRoom(null);
  };

  return (
    <div className="min-h-screen animated-bg grid-pattern relative overflow-hidden">
      {/* Main Menu */}
      {viewState === "menu" && (
        <MainMenu 
          onStartGame={handleStartGame}
          onLevels={() => setViewState("level-selector")}
          onMultiplayer={handleMultiplayer}
          onCreateRoom={handleCreateRoom}
          user={user}
        />
      )}

      {/* Level Selector */}
      {viewState === "level-selector" && (
        <LevelSelector
          completedLevelIds={completedLevelIds}
          onSelectLevel={(level) => {
            setSelectedLevel(level);
            engine.start(GameMode.LEVEL, level);
            setViewState("level-game");
            setCombo(0);
          }}
          onClose={() => setViewState("menu")}
        />
      )}

      {/* Level Game */}
      {viewState === "level-game" && selectedLevel && gameState === GameState.PLAYING && (
        <ScreenShake intensity={2} trigger={screenShake}>
          <div className="min-h-screen animated-bg grid-pattern relative">
            {/* Leave Game Button */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <LeaveGameButton
                onLeave={() => {
                  engine.reset();
                  setViewState("menu");
                  setSelectedLevel(null);
                  setCombo(0);
                }}
                variant="icon"
              />
            </div>

            <div className="container mx-auto px-4 py-8 pt-20">
              <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
                {/* Game Board */}
                <div className="flex-shrink-0">
                  <GameBoard engine={engine} />
                </div>

                {/* Side Panel */}
                <div className="flex flex-col gap-6 w-full lg:w-80">
                  {/* Level Progress */}
                  <LevelProgress
                    level={selectedLevel}
                    currentLines={engine.stats.lines}
                    currentTime={engine.stats.time}
                    isTimeLimit={!!selectedLevel.timeLimit}
                  />
                  
                  <GameHUD engine={engine} />
                  <GameControls />
                </div>
              </div>
              
              {/* Line Clear Animation */}
              {showLineAnimation && (
                <LineClearAnimation
                  lines={clearedLines}
                  onComplete={() => {
                    setShowLineAnimation(false);
                    setClearedLines([]);
                  }}
                />
              )}
            </div>

            {/* Battle Effects */}
            {battleEffect && (
              <BattleEffects
                trigger={battleEffect}
                intensity={2}
                onComplete={() => setBattleEffect(null)}
              />
            )}

            {/* Achievement Popup */}
            <AchievementPopup
              achievement={achievement}
              onClose={() => setAchievement(null)}
            />

            {/* Combo Effect */}
            <ComboEffect
              combo={combo}
              onComplete={() => {
                if (combo > 0) {
                  setTimeout(() => setCombo(0), 2000);
                }
              }}
            />
          </div>
        </ScreenShake>
      )}

      {/* Level Complete Screen */}
      {viewState === "level-complete" && selectedLevel && (
        <LevelCompleteScreen
          level={selectedLevel}
          score={engine.stats.score}
          lines={engine.stats.lines}
          time={engine.stats.time}
          onNext={() => {
            // Find next level
            const nextLevelId = selectedLevel.id + 1;
            const nextLevel = LEVELS.find((l) => l.id === nextLevelId);
            const unlocked = getUnlockedLevels(completedLevelIds);
            if (nextLevel && unlocked.some((l) => l.id === nextLevelId)) {
              setSelectedLevel(nextLevel);
              engine.start(GameMode.LEVEL, nextLevel);
              setViewState("level-game");
              setCombo(0);
            } else {
              setViewState("level-selector");
              setSelectedLevel(null);
            }
          }}
          onRetry={() => {
            engine.start(GameMode.LEVEL, selectedLevel);
            setViewState("level-game");
            setCombo(0);
          }}
          onMenu={() => {
            setViewState("menu");
            setSelectedLevel(null);
            engine.reset();
          }}
        />
      )}

      {/* Multiplayer Join by Code */}
      {viewState === "multiplayer-join" && (
        <RoomCodeJoin
          onJoinRoom={handleJoinRoomByCode}
          onBack={() => setViewState("menu")}
        />
      )}

      {/* Room Created - Show Code */}
      {viewState === "multiplayer-created" && currentRoom && (
        <RoomCreated
          roomCode={createdRoomCode}
          roomName={currentRoom.name}
          roomId={currentRoom.id}
          onBack={() => setViewState("menu")}
        />
      )}

      {/* Multiplayer Lobby */}
      {viewState === "multiplayer-lobby" && currentRoom && (
        <MultiplayerLobby
          room={currentRoom}
          currentUserId={user?.id || ""}
          onStartGame={handleStartMultiplayerGame}
          onLeaveRoom={handleLeaveRoom}
          onToggleReady={handleToggleReady}
        />
      )}

      {/* Multiplayer Game */}
      {viewState === "multiplayer-game" && currentRoom && (
        <MultiplayerGameScreen
          room={currentRoom}
          currentUserId={user?.id || ""}
          onGameEnd={handleMultiplayerGameEnd}
          onLeave={handleLeaveRoom}
        />
      )}

      {/* Single Player Game */}
      {viewState === "single-player" && gameState === GameState.PLAYING && (
        <ScreenShake intensity={2} trigger={screenShake}>
          <div className="min-h-screen animated-bg grid-pattern relative">
            {/* Leave Game Button */}
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <LeaveGameButton
                onLeave={() => {
                  engine.pause();
                  setViewState("menu");
                  engine.reset();
                  setCombo(0);
                  setCurrentLevel(1);
                }}
                variant="icon"
              />
            </div>

            <div className="container mx-auto px-4 py-8 pt-20">
              <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
                {/* Game Board */}
                <div className="flex-shrink-0">
                  <GameBoard engine={engine} />
                </div>

                {/* Side Panel */}
                <div className="flex flex-col gap-6 w-full lg:w-80">
                  <GameHUD engine={engine} />
                  <GameControls />
                </div>
              </div>
              
              {/* Line Clear Animation */}
              {showLineAnimation && (
                <LineClearAnimation
                  lines={clearedLines}
                  onComplete={() => {
                    setShowLineAnimation(false);
                    setClearedLines([]);
                  }}
                />
              )}
            </div>

            {/* Battle Effects */}
            {battleEffect && (
              <BattleEffects
                trigger={battleEffect}
                intensity={2}
                onComplete={() => setBattleEffect(null)}
              />
            )}

            {/* Achievement Popup */}
            <AchievementPopup
              achievement={achievement}
              onClose={() => setAchievement(null)}
            />

            {/* Combo Effect */}
            <ComboEffect
              combo={combo}
              onComplete={() => {
                if (combo > 0) {
                  setTimeout(() => setCombo(0), 2000);
                }
              }}
            />
          </div>
        </ScreenShake>
      )}

      {/* 3D Avatar Animation */}
      {show3DAvatar && (
        <Avatar3D
          show={show3DAvatar}
          linesCleared={avatarLines}
          onComplete={() => setShow3DAvatar(false)}
        />
      )}

      {gameState === GameState.PAUSED && viewState === "single-player" && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-900 border-2 border-blue-500/50 rounded-lg p-8 glow-effect max-w-md w-full mx-4"
          >
            <h2 className="text-3xl font-bold text-white mb-4 neon-text text-blue-400">
              Game Paused
            </h2>
            <p className="text-slate-400 mb-6">Press ESC to resume</p>
            <div className="flex gap-4">
              <button
                onClick={() => engine.resume()}
                className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold transition-colors"
              >
                Resume
              </button>
              <LeaveGameButton
                onLeave={() => {
                  engine.reset();
                  setViewState("menu");
                  setCombo(0);
                  setCurrentLevel(1);
                }}
                variant="button"
              />
            </div>
          </motion.div>
        </div>
      )}

      {gameState === GameState.GAME_OVER && viewState === "single-player" && (
        <GameOverScreen 
          engine={engine} 
          onRestart={handleRestart}
          onMenu={() => {
            setViewState("menu");
            setCombo(0);
            setCurrentLevel(1);
          }}
        />
      )}

      {/* Chat Assistant Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full flex items-center justify-center shadow-lg glow-effect transition-all z-40"
        aria-label="Toggle chat assistant"
      >
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>

      {/* Chat Assistant */}
      {showChat && (
        <ChatAssistant onClose={() => setShowChat(false)} />
      )}
    </div>
  );
}

