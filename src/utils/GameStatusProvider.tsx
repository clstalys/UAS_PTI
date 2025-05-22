import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

import { applyOverTime } from "./script";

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
};

const GameStatusContext = createContext<GameStatusContextType | undefined>(
  undefined
);

type Props = {
  children: ReactNode;
};

export const GameStatusProvider = ({ children }: Props) => {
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
  });

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(1);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());

  const [inventory, setInventory] = useState<{ [key: string]: number }>({});

  const changeStatus = (changes: Partial<GameStatus>) => {
    setStatus((prev) => {
      const updatedStatus: Partial<GameStatus> = {};

      (Object.keys(changes) as (keyof GameStatus)[]).forEach((key) => {
        const current = prev[key];
        const delta = changes[key];

        if (typeof current === "number" && typeof delta === "number") {
          const result = current + delta;
          (updatedStatus as any)[key] =
            key === "money"
              ? Math.max(0, result)
              : Math.min(100, Math.max(0, result));
        } else {
          (updatedStatus as any)[key] = delta;
        }
      });

      return {
        ...prev,
        ...updatedStatus,
      };
    });

    setLastActivityTime(Date.now());
  };

  const addItem = (itemName: string) => {
    setInventory((prev) => ({
      ...prev,
      [itemName]: (prev[itemName] || 0) + 1,
    }));
  };

  const useItem = (itemName: string): boolean => {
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

  const updateActivity = (activity: string) => {
    setStatus((prev) => ({ ...prev, activity }));
    setLastActivityTime(Date.now());
  };

  const updateAvatar = (avatar: string) => {
    setStatus((prev) => ({ ...prev, avatar }));
  };

  const fastForwardActivity = () => {
    setStatus((prev) => ({
      ...prev,
      activity: "idle",
    }));
    setLastActivityTime(Date.now());
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setGameMinutes((prevMinutes) => {
        let minutes = prevMinutes + 1;
        let hours = gameHours;
        let newDayIndex = dayIndex;

        if (minutes >= 60) {
          minutes = 0;
          hours += 1;
        }
        if (hours >= 24) {
          hours = 0;
          newDayIndex = (dayIndex + 1) % 7;
        }

        setGameHours(hours);
        setDayIndex(newDayIndex);

        const formattedTime = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}`;

        setStatus((prev) => ({
          ...prev,
          time: formattedTime,
          day: days[newDayIndex],
        }));

        return minutes;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameHours, dayIndex]);

  useEffect(() => {
    const hungerInterval = setInterval(() => {
      changeStatus({ hunger: -1 });
    }, 5000);
    return () => clearInterval(hungerInterval);
  }, []);

  useEffect(() => {
    const energyInterval = setInterval(() => {
      changeStatus({ energy: -1 });
    }, 15000);
    return () => clearInterval(energyInterval);
  }, []);

  useEffect(() => {
    const hygieneInterval = setInterval(() => {
      changeStatus({ hygiene: -1 });
    }, 30000);
    return () => clearInterval(hygieneInterval);
  }, []);

  useEffect(() => {
    const happinessCheck = setInterval(() => {
      setStatus((prev) => {
        const shouldDecrease =
          prev.hunger < 20 || prev.energy < 20 || prev.hygiene < 20;
        return shouldDecrease
          ? { ...prev, happiness: Math.max(0, prev.happiness - 1) }
          : prev;
      });
    }, 5000);
    return () => clearInterval(happinessCheck);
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
      const shouldTrigger = Math.random() < 0.1;
      if (shouldTrigger) {
        alert("Cuaca buruk melanda! Energi berkurang 10 poin.");
        changeStatus({ weather: "bad" });

        applyOverTime(changeStatus, { energy: -10 }, 5, "rain", updateActivity);

        setTimeout(() => {
          changeStatus({ weather: "clear" });
        }, 5000);
      }
    }, 20000);
    return () => clearInterval(weatherInterval);
  }, []);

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
