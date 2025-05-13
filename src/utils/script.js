import { useEffect, useState } from "react";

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

  const getTimeClass = (timeStr) => {
    const [hours] = timeStr.split(":").map(Number);

    if (hours >= 6 && hours < 12) return "morning";
    if (hours >= 12 && hours < 16) return "afternoon";
    if (hours >= 16 && hours < 18) return "evening";
    return "night";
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
  };

  export function getBeachActivities(changeStatus) {
    return {
        playSand: () => changeStatus({ happiness: 10, hygiene: -10 }),
        sunbathe: () => changeStatus({ energy: 10, hygiene: -5 }),
        sightseeing: () => changeStatus({ happiness: 10 }),
        buyDrink: () => changeStatus({ hunger: 3, money: -3000 }),
        buyFood: () => changeStatus({ hunger: 5, money: -5000 }),
        swim: () =>
        changeStatus({ money: -25000, hygiene: -5, energy: -30, happiness: 10 }),
        sleep: () => changeStatus({ energy: 20 }),
        bath: () => changeStatus({ hygiene: 10 }),
    };
  };

  export function getMountainActivities(changeStatus) {
    return {
      camping: () => changeStatus({ happiness: 10, hygiene: -10, money: -25000 }),
      climbMountain: () => changeStatus({ energy: -20, hygiene: -10 }),
      collectFlora: () => changeStatus({ happiness: 5, hygiene: -10, energy: -5 }),
      enjoyNature: () => changeStatus({ happiness: 10 }),
      meditate: () => changeStatus({ happiness: 5, energy: 15 }),
    };
  }
  
  return { status, activities };
}
