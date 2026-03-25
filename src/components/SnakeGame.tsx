import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 120;

type Point = { x: number; y: number };

const generateFood = (snake: Point[]): Point => {
  let newFood: Point;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  
  const directionRef = useRef(direction);
  const gameLoopRef = useRef<number | null>(null);

  useEffect(() => {
    setFood(generateFood(INITIAL_SNAKE));
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (gameOver) return;
    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (directionRef.current.y !== 1) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (directionRef.current.y !== -1) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (directionRef.current.x !== 1) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (directionRef.current.x !== -1) setDirection({ x: 1, y: 0 });
        break;
      case ' ':
      case 'p':
      case 'P':
        setIsPaused(prev => !prev);
        break;
    }
  }, [gameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + directionRef.current.x,
        y: head.y + directionRef.current.y,
      };

      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 1;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [gameOver, isPaused, food, highScore]);

  useEffect(() => {
    const speed = Math.max(40, INITIAL_SPEED - Math.floor(score / 5) * 10);
    gameLoopRef.current = window.setInterval(moveSnake, speed);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, score]);

  return (
    <div className="flex flex-col items-center w-full max-w-lg border-4 border-[#0ff] bg-black p-4 relative">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#f0f] -translate-x-1 -translate-y-1" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#f0f] translate-x-1 -translate-y-1" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#f0f] -translate-x-1 translate-y-1" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#f0f] translate-x-1 translate-y-1" />

      {/* Score Header */}
      <div className="flex justify-between w-full mb-4 border-b-2 border-[#0ff] pb-2">
        <div className="flex flex-col">
          <span className="text-[#f0f] text-lg">DATA_RECOVERED</span>
          <span className="text-4xl text-[#0ff]">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[#f0f] text-lg">MAX_CAPACITY</span>
          <span className="text-4xl text-[#0ff]">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative w-full aspect-square border-2 border-[#f0f] bg-[#050505]">
        <div 
          className="grid w-full h-full"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`
                  w-full h-full border-[0.5px] border-[#0ff]/10
                  ${isHead ? 'bg-[#0ff] shadow-[0_0_10px_#0ff] z-10' : ''}
                  ${isBody ? 'bg-[#0ff]/70' : ''}
                  ${isFood ? 'bg-[#f0f] shadow-[0_0_15px_#f0f] animate-ping' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center border-4 border-[#f0f]">
            <h2 className="text-5xl text-[#f0f] mb-4 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <p className="text-[#0ff] text-xl mb-8">SECTOR_CORRUPTED: {score}</p>
            <button 
              onClick={resetGame}
              className="px-8 py-2 bg-[#0ff] text-black text-2xl hover:bg-[#f0f] hover:text-white transition-colors uppercase"
            >
              [ REBOOT_SYSTEM ]
            </button>
          </div>
        )}

        {isPaused && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <h2 className="text-4xl text-[#0ff] animate-pulse">SYSTEM_PAUSED</h2>
          </div>
        )}
      </div>

      {/* Controls Hint */}
      <div className="mt-4 w-full text-center text-[#f0f] text-sm border-t-2 border-[#0ff] pt-2">
        INPUT_REQ: [W,A,S,D] OR [ARROWS] // [SPACE] TO HALT
      </div>
    </div>
  );
}
