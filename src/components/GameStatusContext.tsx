import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type GameStatus = {
  hunger: number;
  happiness: number;
  energy: number;
  hygiene: number;
  money: number;
  time: string;
  day: string;
};

type GameStatusContextType = {
  status: GameStatus;
  changeStatus: (changes: Partial<GameStatus>) => void;
};

const GameStatusContext = createContext<GameStatusContextType | undefined>(
  undefined
);

export const GameStatusProvider = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<GameStatus>({
    hunger: 50,
    happiness: 50,
    energy: 50,
    hygiene: 50,
    money: 150000,
    time: "06:00",
    day: "Senin",
  });

  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const [gameMinutes, setGameMinutes] = useState(0);
  const [gameHours, setGameHours] = useState(6);
  const [dayIndex, setDayIndex] = useState(1);
  const [lastActivityTime, setLastActivityTime] = useState(Date.now());

  const changeStatus = (changes: Partial<GameStatus>) => {
    setStatus((prev) => ({
      ...prev,
      ...Object.keys(changes).reduce((acc: any, key) => {
        const prevValue = prev[key as keyof GameStatus];
        const changeValue = changes[key as keyof GameStatus];

        if (typeof prevValue === "number" && typeof changeValue === "number") {
          acc[key] = Math.max(0, prevValue + changeValue);
        }
        return acc;
      }, {}),
    }));
    setLastActivityTime(Date.now());
  };

  // Time & day clock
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

        const formattedTime =
          (hours < 10 ? "0" : "") +
          hours +
          ":" +
          (minutes < 10 ? "0" : "") +
          minutes;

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

  // Hunger decay
  useEffect(() => {
    const hungerInterval = setInterval(() => {
      changeStatus({ hunger: -1 });
    }, 5000);
    return () => clearInterval(hungerInterval);
  }, []);

  // Energy decay
  useEffect(() => {
    const energyInterval = setInterval(() => {
      changeStatus({ energy: -1 });
    }, 15000);
    return () => clearInterval(energyInterval);
  }, []);

  // Hygiene decay
  useEffect(() => {
    const hygieneInterval = setInterval(() => {
      changeStatus({ hygiene: -1 });
    }, 30000);
    return () => clearInterval(hygieneInterval);
  }, []);

  // Happiness decay if other stats low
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

  // Idle penalty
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

  return (
    <GameStatusContext.Provider value={{ status, changeStatus }}>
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
