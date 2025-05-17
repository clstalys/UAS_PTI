import { createContext, useContext, useState, useEffect } from "react";

const GameStatusContext = createContext();

export const GameStatusProvider = ({ children }) => {
  const [status, setStatus] = useState({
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

  const changeStatus = (changes) => {
    setStatus((prev) => ({
      ...prev,
      ...Object.keys(changes).reduce((acc, key) => {
        const value = changes[key];
        acc[key] = Math.max(0, prev[key] + value);
        return acc;
      }, {}),
    }));
    setLastActivityTime(Date.now());
  };

  // TIME & DAY progression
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

  // HUNGER -1 tiap 5 detik
  useEffect(() => {
    const hungerInterval = setInterval(() => {
      changeStatus({ hunger: -1 });
    }, 5000);
    return () => clearInterval(hungerInterval);
  }, []);

  // ENERGY -1 tiap 15 detik
  useEffect(() => {
    const energyInterval = setInterval(() => {
      changeStatus({ energy: -1 });
    }, 15000);
    return () => clearInterval(energyInterval);
  }, []);

  // HYGIENE -1 tiap 30 detik
  useEffect(() => {
    const hygieneInterval = setInterval(() => {
      changeStatus({ hygiene: -1 });
    }, 30000);
    return () => clearInterval(hygieneInterval);
  }, []);

  // HAPPINESS turun kalau kondisi buruk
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

  // HAPPINESS -10 kalau idle > 3 menit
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

export const useGameStatus = () => useContext(GameStatusContext);
