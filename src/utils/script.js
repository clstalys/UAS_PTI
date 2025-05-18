import { useEffect, useState } from "react";

export function getTimeClass(timeStr) {
  const [hours] = timeStr.split(":").map(Number);
  if (hours >= 6 && hours < 12) return "morning";
  if (hours >= 12 && hours < 16) return "afternoon";
  if (hours >= 16 && hours < 18) return "evening";
  return "night";
}

export function useGameStatus() {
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
        acc[key] = Math.max(
          0,
          typeof prev[key] === "number" ? prev[key] + value : prev[key]
        );
        return acc;
      }, {}),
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

  return { status, changeStatus };
}

export function getGameActivities(changeStatus) {
  return {
    // Aktivitas Pantai
    playSand: () => changeStatus({ happiness: 10, hygiene: -10 }),
    sunbathe: () => changeStatus({ energy: 10, hygiene: -5 }),
    sightseeing: () => changeStatus({ happiness: 10 }),
    buyDrink: () => changeStatus({ hunger: 3, money: -3000 }),
    buyFood: () => changeStatus({ hunger: 5, money: -5000 }),
    swim: () =>
      changeStatus({ money: -25000, hygiene: -5, energy: -30, happiness: 10 }),
    sleep: () => changeStatus({ energy: 20 }),
    bath: () => changeStatus({ hygiene: 10 }),

    // Aktivitas Gunung
    camping: () => changeStatus({ happiness: 10, hygiene: -10, money: -25000 }),
    climbMountain: () => changeStatus({ energy: -20, hygiene: -10 }),
    collectFlora: () =>
      changeStatus({ happiness: 5, hygiene: -10, energy: -5 }),
    enjoyNature: () => changeStatus({ happiness: 10 }),
    meditate: () => changeStatus({ happiness: 5, energy: 15 }),

    // Aktivitas Danau
    picnicLake: () =>
      changeStatus({ happiness: 10, hunger: 10, hygiene: -10, money: -25000 }),
    fishingLake: () => changeStatus({ happiness: 5, energy: -10 }),
    boatRideLake: () =>
      changeStatus({ happiness: 10, hygiene: -5, money: -10000 }),
    readBookCabin: () => changeStatus({ energy: 10, hunger: -5 }),
    sleepCabin: () => changeStatus({ energy: 15 }),
    buyFishingRod: () => changeStatus({ money: -25000 }),

    // Aktivitas Kuil
    cleanTemple: () => changeStatus({ hygiene: 10, money: 10000, energy: -10 }),
    ringBell: () => changeStatus({ energy: -2 }),
    pray: () => changeStatus({ happiness: 10, energy: 5 }),
    FeedTheFish: () =>
      changeStatus({ happiness: 5, hygiene: -5, money: -5000 }),
    drawScenery: () => changeStatus({ happiness: 5 }),

    // Aktivitas Rumah
    sleepInBedroom: () => changeStatus({ energy: 15 }),
    meTime: () => changeStatus({ happiness: 5 }),
    watchTV: () => changeStatus({ happiness: 5 }),
    playGames: () => changeStatus({ happiness: 10, energy: -5 }),
    workOut: () => changeStatus({ energy: -10, hygiene: -5, hunger: -5 }),
    shower: () => changeStatus({ hygiene: 20 }),
    makeUp: () => changeStatus({ hygiene: 5 }),
    brushTeeth: () => changeStatus({ hygiene: 5 }),
    cook: () => changeStatus({ hunger: 15, energy: -5 }),
    cleanKitchen: () => changeStatus({ hygiene: 10, energy: -10 }),
  };
}
