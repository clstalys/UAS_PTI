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
};

const GameStatusContext = createContext<GameStatusContextType | undefined>(
  undefined
);

type Props = { children: ReactNode };

export const GameStatusProvider = ({ children }: Props) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(1);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());
  const [isFastForwarded, setIsFastForwarded] = useState(false);

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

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

  const [inventory, setInventory] = useState<{ [key: string]: number }>({
    pencil: 1,
    book: 1,
    cosmetics: 1,
    bracelet: 1,
    camera: 1,
    magnifier: 1,
    toothbrush: 1,
  });

  const activityEffects: {
    [key: string]: {
      status: Partial<GameStatus>;
      duration: number;
    };
  } = {
    berenang: {
      status: { energy: -20, hygiene: -5, happiness: 10, money: -25000 },
      duration: 10,
    },
    mandi: { status: { hygiene: 15 }, duration: 5 },
    makanbento: { status: { hunger: 15 }, duration: 5 },
    tidur: { status: { energy: 20 }, duration: 10 },
    metime: { status: { happiness: 5 }, duration: 5 },
    bacabuku: { status: { energy: 10, hunger: -5 }, duration: 5 },
    olahraga: { status: { energy: -10, hygiene: -5, hunger: -5 }, duration: 5 },
    doa: { status: { happiness: 10, energy: 5 }, duration: 5 },
    bersihkuil: {
      status: { hygiene: 10, money: 10000, energy: -10 },
      duration: 5,
    },
  };

  const changeStatus = (changes: Partial<GameStatus>) => {
    setStatus((prev) => {
      const updated: Partial<GameStatus> = {};
      for (const key in changes) {
        const delta = changes[key as keyof GameStatus];
        const current = prev[key as keyof GameStatus];

        if (typeof current === "number" && typeof delta === "number") {
          updated[key as keyof GameStatus] =
            key === "money"
              ? Math.max(0, current + delta)
              : Math.max(0, Math.min(100, current + delta));
        } else {
          updated[key as keyof GameStatus] = delta;
        }
      }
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

  // Reset isFastForwarded setiap selesai aktivitas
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
