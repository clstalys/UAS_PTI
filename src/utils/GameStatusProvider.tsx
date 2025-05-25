import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { applyOverTime } from "./script";

type GameStatus = {
  hunger: number;
  happiness: number;
  energy: number;
  hygiene: number;
  money: number;
  time: string;
  day: string;
  activity: string;
  avatar: string;
  weather: string;
  hasDrawn: boolean;
  activitiesDone?: string[];
  placesVisited?: string[];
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

export const GameStatusProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<GameStatus>({
    hunger: 50,
    happiness: 50,
    energy: 50,
    hygiene: 50,
    money: 150000,
    time: "06:00",
    day: "Senin",
    activity: "idle",
    avatar: localStorage.getItem("playerCharacter") || "bubu",
    weather: "clear",
    hasDrawn: false,
    activitiesDone: [],
    placesVisited: [],
  });

  const [inventory, setInventory] = useState<{ [key: string]: number }>({});
  const [isFastForwarded, setIsFastForwarded] = useState(false);
  const [position, setPosition] = useState({ top: 10, left: 10 });
  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(1);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());

  const navigate = useNavigate();
  const location = useLocation();

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

  const changeStatus = (changes: Partial<GameStatus>) => {
    setStatus((prev) => {
      const updated: Partial<GameStatus> = {};

      const changeStatus = (changes: Partial<GameStatus>) => {
        setStatus((prev) => {
          const updated: Partial<GameStatus> = {};

          for (const key in changes) {
            const typedKey = key as keyof GameStatus;
            const delta = changes[typedKey];
            const current = prev[typedKey];

            if (delta === undefined || current === undefined) continue;

            if (typeof current === "number" && typeof delta === "number") {
              updated[typedKey] =
                typedKey === "money"
                  ? Math.max(0, current + delta)
                  : Math.max(0, Math.min(100, current + delta));
            } else if (Array.isArray(current) && Array.isArray(delta)) {
              updated[typedKey] = Array.from(
                new Set([...(current as any), ...(delta as any)])
              );
            } else {
              updated[typedKey] = delta;
            }
          }

          return { ...prev, ...updated };
        });

        setLastActivityTime(Date.now());
      };

      return { ...prev, ...updated };
    });
    setLastActivityTime(Date.now());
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
      activity: "idle",
      avatar: localStorage.getItem("playerCharacter") || "bubu",
      weather: "clear",
      hasDrawn: false,
      activitiesDone: [],
      placesVisited: [],
    });
    setInventory({});
    setGameMinutes(0);
    setGameHours(6);
    setDayIndex(1);
    setLastActivityTime(Date.now());
    setPosition({ top: 10, left: 10 });
  };

  const fastForwardActivity = () => {
    const currentActivity = status.activity || "";
    const effect = activityEffects[currentActivity];
    if (effect) {
      changeStatus(effect.status);
    }
    setIsFastForwarded(true);
    setStatus((prev) => ({ ...prev, activity: "idle" }));
    setLastActivityTime(Date.now());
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
        setStatus((prev) => ({ ...prev, time: timeStr, day: days[newDayIdx] }));
        return min;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [gameHours, dayIndex]);

  useEffect(() => {
    const { hunger, energy, hygiene, happiness } = status;
    const hap = setInterval(() => {
      if (hunger < 20 || energy < 20 || hygiene < 20) {
        setStatus((prev) => ({
          ...prev,
          happiness: Math.max(0, happiness - 1),
        }));
      }
    }, 5000);
    return () => clearInterval(hap);
  }, [status]);

  useEffect(() => {
    const interval = setInterval(() => {
      const allowedPaths = [
        "/LayoutGame",
        "/HomePage",
        "/BeachPage",
        "/MountainPage",
        "/LakePage",
        "/TemplePage",
      ];
      if (!allowedPaths.includes(location.pathname)) return;

      if (Math.random() < 0.1) {
        alert("Cuaca buruk melanda! Energi akan berkurang selama 5 detik.");
        changeStatus({ weather: "bad" });
        applyOverTime(
          changeStatus,
          { energy: -10 },
          5,
          "rain",
          updateActivity,
          isFastForwarded
        );
        setTimeout(() => changeStatus({ weather: "clear" }), 5000);
      }
    }, 20000);
    return () => clearInterval(interval);
  }, [location.pathname, isFastForwarded]);

  useEffect(() => {
    if (status.activity === "idle" && isFastForwarded) {
      setIsFastForwarded(false);
    }
  }, [status.activity]);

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
