import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { applyOverTime } from "./script";
import { useLocation } from "react-router-dom";

type GameStatus = {
  hunger: number;
  happiness: number;
  energy: number;
  hygiene: number;
  money: number;
  time: string;
  day: string;
  activity?: string;
  avatar: string;
  weather?: string;
  hasDrawn?: boolean;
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
};

const GameStatusContext = createContext<GameStatusContextType | undefined>(
  undefined
);
type Props = { children: ReactNode };

export const GameStatusProvider = ({ children }: Props) => {
  const location = useLocation();
  const navigate = useNavigate();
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
  });

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(1);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());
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
    setDayIndex(1);
    setLastActivityTime(Date.now());
  };

  const fastForwardActivity = () => {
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

    if (isUnlimited) {
      if (inventory[itemName] >= 1) return true;
      alert(`Kamu tidak punya item "${itemName}"`);
      return false;
    }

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

  // Trigger Game Over at 23:59
  useEffect(() => {
    const [hour, minute] = status.time.split(":").map(Number);
    if (hour === 23 && minute === 59) {
      navigate("/score");
    }
  }, [status.time, navigate]);

  // Penurunan status berkala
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
