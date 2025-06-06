import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { applyOverTime } from "./script";
import { fastForwardCurrentActivity } from "./script";

type GameStatus = {
  hunger: number;
  happiness: number;
  energy: number;
  hygiene: number;
  money: number;
  time: string;
  day: string;
  dayNumber: number;
  activity: string;
  avatar: string;
  weather: string;
  hasDrawn: boolean;
  activitiesDone?: string[];
  placesVisited?: string[];
  itemsCollected?: string[];
};

type GameStatusContextType = {
  status: GameStatus;
  changeStatus: (changes: Partial<GameStatus>) => void;
  updateActivity: (activity: string) => void;
  updateAvatar: (avatar: string) => void;
  fastForwardActivity: () => void;
  inventory: { [key: string]: number };
  addItem: (itemName: string) => void;
  useItem: (itemName: string) => boolean;
  resetStatus: () => void;
  isFastForwarded: boolean;
  moveAvatar: (dir: "up" | "down" | "left" | "right") => void;
  position: { top: number; left: number };
  isScoreVisible: boolean;
  setIsScoreVisible: (value: boolean) => void;
  nextDay: () => void;
  recordActivity: (activity: string) => void;
  visitPlace: (place: string) => void;
  collectItem: (itemName: string) => void;
  totalScore: number;
  addDailyScore: (dailyScore: number) => void;
  dailyScores: number[];
  setDailyScores: React.Dispatch<React.SetStateAction<number[]>>;
};

const GameStatusContext = createContext<GameStatusContextType | undefined>(
  undefined
);

const activityEffects: {
  [key: string]: {
    status: Partial<GameStatus>;
    duration: number;
  };
} = {
  playsand: { status: { happiness: 10, hygiene: -10 }, duration: 5 },
  sunbathe: { status: { energy: 10, hygiene: -5 }, duration: 5 },
  sightseeing: { status: { happiness: 10 }, duration: 5 },
  drink: { status: { hunger: 3 }, duration: 3 },
  eat: { status: { hunger: 5 }, duration: 5 },
  swim: { status: { hygiene: -10, energy: -20, happiness: 10 }, duration: 10 },
  sleep: { status: { energy: 20 }, duration: 10 },
  bath: { status: { hygiene: 15 }, duration: 5 },
  metime: { status: { happiness: 5 }, duration: 5 },
  watch: { status: { happiness: 5 }, duration: 5 },
  makeup: { status: { hygiene: 5 }, duration: 5 },
  playGame: { status: { happiness: 10, energy: -5 }, duration: 5 },
  workout: { status: { energy: -10, hygiene: -5, hunger: -5 }, duration: 5 },
  brushteeth: { status: { hygiene: 5 }, duration: 5 },
  cook: { status: { energy: -5 }, duration: 5 },
  bento: { status: { hunger: 15 }, duration: 5 },
  clean: { status: { hygiene: 10, energy: -5 }, duration: 5 },
  camping: {
    status: { happiness: 10, hygiene: -10, money: -25000 },
    duration: 10,
  },
  climb: { status: { energy: -20, hygiene: -10 }, duration: 10 },
  flora1: { status: { happiness: 5, hygiene: -10, energy: -5 }, duration: 5 },
  nature: { status: { happiness: 10 }, duration: 5 },
  meditate: { status: { happiness: 5, energy: 15 }, duration: 5 },
  cleanTemple: {
    status: { hygiene: 10, money: 10000, energy: -10 },
    duration: 5,
  },
  bel: { status: { energy: -2 }, duration: 2 },
  pray: { status: { happiness: 10, energy: 5 }, duration: 5 },
  draw: { status: { happiness: 5 }, duration: 5 },
  photo: { status: { happiness: 3 }, duration: 3 },
  picnic: { status: { happiness: 10, hunger: 10, hygiene: -10 }, duration: 10 },
  boat: { status: { happiness: 10, hygiene: -5 }, duration: 5 },
  duck: { status: { happiness: 10, hygiene: -5 }, duration: 5 },
  book: { status: { energy: 10, hunger: -5 }, duration: 5 },
  flora2: { status: { happiness: 5, hygiene: -10, energy: -5 }, duration: 5 },
};

type Props = { children: ReactNode };

export const GameStatusProvider = ({ children }: Props) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [dailyScores, setDailyScores] = useState<number[]>([]);
  const [status, setStatus] = useState<GameStatus>({
    hunger: 50,
    happiness: 50,
    energy: 50,
    hygiene: 50,
    money: 150000,
    time: "06:00",
    day: "Senin",
    dayNumber: 1,
    activity: "idle",
    avatar: localStorage.getItem("playerCharacter") || "bubu",
    weather: "clear",
    hasDrawn: false,
    activitiesDone: [],
    placesVisited: [],
  });

  const [totalScore, setTotalScore] = useState(() => {
    const saved = localStorage.getItem("totalScore");
    return saved ? parseInt(saved, 10) : 0;
  });

  const addDailyScore = (dailyScore: number) => {
    setTotalScore((prev) => {
      const newTotal = prev + dailyScore;
      localStorage.setItem("totalScore", newTotal.toString());
      return newTotal;
    });
  };

  const [isFastForwarded, setIsFastForwarded] = useState(false);
  const [position, setPosition] = useState({ top: 10, left: 10 });
  const dayNames = [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
    "Minggu",
  ];
  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(0);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());
  const [isScoreVisible, setIsScoreVisible] = useState(false);
  const [inventory, setInventory] = useState<{ [key: string]: number }>({
    pencil: 1,
    book: 1,
    cosmetics: 1,
    bracelet: 1,
    camera: 1,
    magnifier: 1,
    toothbrush: 1,
  });

  const changeStatus = (changes: Partial<GameStatus>) => {
    setStatus((prev) => {
      const updated: Partial<GameStatus> = {};
      (Object.keys(changes) as (keyof GameStatus)[]).forEach((key) => {
        const current = prev[key];
        const delta = changes[key];
        if (typeof current === "number" && typeof delta === "number") {
          const result = current + delta;
          (updated as any)[key] =
            key === "money"
              ? Math.max(0, result)
              : Math.min(100, Math.max(0, result));
        } else {
          (updated as any)[key] = delta;
        }
      });
      return { ...prev, ...updated };
    });
    setLastActivityTime(Date.now());
  };

  const recordActivity = (activity: string) => {
    setStatus((prev) => ({
      ...prev,
      activitiesDone: Array.from(
        new Set([...(prev.activitiesDone || []), activity])
      ),
    }));
  };

  const visitPlace = (place: string) => {
    setStatus((prev) => ({
      ...prev,
      placesVisited: Array.from(
        new Set([...(prev.placesVisited || []), place])
      ),
    }));
  };

  const collectItem = (itemName: string) => {
    setStatus((prev) => ({
      ...prev,
      itemsCollected: Array.from(
        new Set([...(prev.itemsCollected || []), itemName])
      ),
    }));
  };
  const updateActivity = (activity: string) => {
    setStatus((prev) => ({ ...prev, activity }));
    setLastActivityTime(Date.now());
  };

  const updateAvatar = (avatar: string) => {
    setStatus((prev) => ({ ...prev, avatar }));
  };

  const resetStatus = () => {
    setStatus({
      hunger: 50,
      happiness: 50,
      energy: 50,
      hygiene: 50,
      money: 150000,
      time: "06:00",
      day: "Senin",
      dayNumber: 1,
      activity: "idle",
      avatar: localStorage.getItem("playerCharacter") || "bubu",
      weather: "clear",
      hasDrawn: false,
      activitiesDone: [],
      placesVisited: [],
      itemsCollected: [],
    });

    setInventory({
      pencil: 1,
      book: 1,
      cosmetics: 1,
      bracelet: 1,
      camera: 1,
      magnifier: 1,
      toothbrush: 1,
    });

    setGameMinutes(0);
    setGameHours(6);
    setDayIndex(0);
    setLastActivityTime(Date.now());
    setPosition({ top: 10, left: 10 });
  };

  const nextDay = () => {
    const dayNames = [
      "Senin",
      "Selasa",
      "Rabu",
      "Kamis",
      "Jumat",
      "Sabtu",
      "Minggu",
    ];
    const currentIndex = dayNames.indexOf(status.day);
    const nextIndex = (currentIndex + 1) % 7;

    setGameMinutes(0);
    setGameHours(0);
    setDayIndex(nextIndex);

    setStatus((prev) => ({
      ...prev,
      time: "06:00",
      day: dayNames[nextIndex],
      dayNumber: (prev.dayNumber || 1) + 1,
      activity: "idle",
      activitiesDone: [],
      placesVisited: [],
      itemsCollected: [],
      hasDrawn: false,
    }));
  };

  const fastForwardActivity = () => {
    const success = fastForwardCurrentActivity(changeStatus);
    if (success) {
      setIsFastForwarded(true);
      setLastActivityTime(Date.now());
    }
  };

  const addItem = (itemName: string) => {
    setInventory((prev) => ({
      ...prev,
      [itemName]: (prev[itemName] || 0) + 1,
    }));
  };

  const useItem = (itemName: string): boolean => {
    const isUnlimited = [
      "pencil",
      "book",
      "cosmetics",
      "bracelet",
      "camera",
      "magnifier",
      "toothbrush",
      "swimsuit",
      "hotel_ticket",
    ].includes(itemName);

    if (isUnlimited && inventory[itemName] >= 1) return true;

    if ((inventory[itemName] || 0) > 0) {
      setInventory((prev) => ({
        ...prev,
        [itemName]: prev[itemName] - 1,
      }));
      return true;
    } else {
      alert(`Kamu tidak punya item "${itemName}"`);
      return false;
    }
  };

  const moveAvatar = (dir: "up" | "down" | "left" | "right") => {
    setPosition((prev) => {
      const moveAmount = 0.5;
      let newTop = prev.top;
      let newLeft = prev.left;

      switch (dir) {
        case "up":
          newTop = Math.max(0, prev.top - moveAmount);
          break;
        case "down":
          newTop = Math.min(90, prev.top + moveAmount);
          break;
        case "left":
          newLeft = Math.max(0, prev.left - moveAmount);
          break;
        case "right":
          newLeft = Math.min(90, prev.left + moveAmount);
          break;
      }

      return { top: newTop, left: newLeft };
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") moveAvatar("up");
      else if (e.key === "ArrowDown") moveAvatar("down");
      else if (e.key === "ArrowLeft") moveAvatar("left");
      else if (e.key === "ArrowRight") moveAvatar("right");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isScoreVisible) return;

    const interval = setInterval(() => {
      setGameMinutes((prev) => {
        let min = prev + 1;
        let hour = gameHours;
        let newDayIdx = dayIndex;

        if (min >= 60) {
          min = 0;
          hour += 1;
        }
        if (hour >= 24) {
          hour = 0;
          newDayIdx = (dayIndex + 1) % 7;
        }

        setGameHours(hour);
        setDayIndex(newDayIdx);

        const timeStr = `${hour.toString().padStart(2, "0")}:${min
          .toString()
          .padStart(2, "0")}`;
        setStatus((prev) => ({
          ...prev,
          time: timeStr,
          day: dayNames[newDayIdx],
        }));

        return min;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isScoreVisible, gameHours, dayIndex]);

  useEffect(() => {
    const [hour, minute] = status.time.split(":").map(Number);
    if (hour === 23 && minute === 59) {
      navigate("/score");
    }
  }, [status.time, navigate]);

  useEffect(() => {
    const hungerInterval = setInterval(
      () => changeStatus({ hunger: -1 }),
      5000
    );
    return () => clearInterval(hungerInterval);
  }, []);

  useEffect(() => {
    const energyInterval = setInterval(
      () => changeStatus({ energy: -1 }),
      15000
    );
    return () => clearInterval(energyInterval);
  }, []);

  useEffect(() => {
    const hygieneInterval = setInterval(
      () => changeStatus({ hygiene: -1 }),
      30000
    );
    return () => clearInterval(hygieneInterval);
  }, []);

  useEffect(() => {
    const happinessInterval = setInterval(() => {
      setStatus((prev) => {
        const bad = prev.hunger < 20 || prev.energy < 20 || prev.hygiene < 20;
        return bad
          ? { ...prev, happiness: Math.max(0, prev.happiness - 1) }
          : prev;
      });
    }, 5000);
    return () => clearInterval(happinessInterval);
  }, []);

  useEffect(() => {
    const idleInterval = setInterval(() => {
      const now = Date.now();
      const idleDuration = now - lastActivityTime;
      if (idleDuration >= 180000) {
        changeStatus({ happiness: -10 });
        setLastActivityTime(now);
      }
    }, 180000);
    return () => clearInterval(idleInterval);
  }, [lastActivityTime]);

  useEffect(() => {
    const weatherInterval = setInterval(() => {
      const allowedPaths = [
        "/LayoutGame",
        "/HomePage",
        "/BeachPage",
        "/MountainPage",
        "/LakePage",
        "/TemplePage",
      ];

      if (!allowedPaths.includes(location.pathname)) return;

      const trigger = Math.random() < 0.1;
      if (trigger) {
        alert("Cuaca buruk melanda! Energi akan berkurang selama 5 detik.");
        changeStatus({ weather: "bad" });
        applyOverTime(changeStatus, { energy: -10 }, 5, "rain", updateActivity);

        setTimeout(() => {
          changeStatus({ weather: "clear" });
        }, 5000);
      }
    }, 20000);

    return () => clearInterval(weatherInterval);
  }, [location.pathname]);

  return (
    <GameStatusContext.Provider
      value={{
        status,
        changeStatus,
        updateActivity,
        updateAvatar,
        fastForwardActivity,
        inventory,
        addItem,
        useItem,
        resetStatus,
        isFastForwarded,
        moveAvatar,
        position,
        isScoreVisible,
        setIsScoreVisible,
        nextDay,
        recordActivity, // 👈 Tambah ini
        visitPlace, // 👈 Tambah ini
        collectItem, // 👈 Tambah ini
        totalScore, // Tambah ini
        addDailyScore, // Tambah ini
        dailyScores,
        setDailyScores,
      }}
    >
      {children}
    </GameStatusContext.Provider>
  );
};

export const useGameStatus = (): GameStatusContextType => {
  const context = useContext(GameStatusContext);
  if (!context) {
    throw new Error("useGameStatus must be used within a GameStatusProvider");
  }
  return context;
};
