import { useEffect, useState } from "react";

export function getTimeClass(timeStr) {
  const [hours] = timeStr.split(":").map(Number);
  if (hours >= 6 && hours < 12) return "morning";
  if (hours >= 12 && hours < 16) return "afternoon";
  if (hours >= 16 && hours < 18) return "evening";
  return "night";
}

export function applyOverTime(changeStatus, totalChanges, durationInSeconds) {
  const interval = 1000;
  const steps = durationInSeconds;
  let currentStep = 0;

  const perTickChanges = {};

  for (const key in totalChanges) {
    const total = totalChanges[key];
    if (typeof total === "number") {
      perTickChanges[key] = total / steps;
    }
  }

  const intervalId = setInterval(() => {
    changeStatus(perTickChanges);
    currentStep++;

    if (currentStep >= steps) {
      clearInterval(intervalId);
    }
  }, interval);
}

export function getGameActivities(changeStatus, status) {
  return {
    // Aktivitas Pantai
    playSand: () => {
      applyOverTime(changeStatus, { happiness: 10, hygiene: -10 }, 5);
    },
    sunbathe: () => {
      applyOverTime(changeStatus, { energy: 10, hygiene: -5 }, 5);
    },
    sightseeing: () => {
      applyOverTime(changeStatus, { happiness: 10 }, 5);
    },
    buyDrink: () => {
      if (status.money < 3000) {
        alert("Uang kamu tidak cukup untuk beli minuman!");
        return;
      }
      changeStatus({ money: -3000 });
      applyOverTime(changeStatus, { hunger: 3 }, 3);
    },
    buyFood: () => {
      if (status.money < 5000) {
        alert("Uang kamu tidak cukup untuk beli makanan!");
        return;
      }
      changeStatus({ money: -5000 });
      applyOverTime(changeStatus, { hunger: 5 }, 5);
    },
    swim: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk berenang!");
        return;
      }
      changeStatus({ money: -25000 });
      applyOverTime(
        changeStatus,
        { hygiene: -5, energy: -30, happiness: 10 },
        15
      );
    },
    sleep: () => {
      applyOverTime(changeStatus, { energy: 20 }, 10);
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 10 }, 5);
    },

    // aktivitas rumah
    sleepInBedroom: () => {
      applyOverTime(changeStatus, { energy: 15 }, 10);
    },
    meTime: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5);
    },
    watchTV: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5);
    },
    playGames: () => {
      applyOverTime(changeStatus, { hapiness: 10, energy: -5 }, 5);
    },
    workOut: () => {
      applyOverTime(changeStatus, { energy: -10, hygiene: -5, hunger: -5 }, 5);
    },
    shower: () => {
      applyOverTime(changeStatus, { hygiene: 20 }, 5);
    },
    brushTeeth: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5);
    },
    cook: () => {
      applyOverTime(changeStatus, { hunger: 15, energy: -5 }, 10);
    },
    cleanKitchen: () => {
      applyOverTime(changeStatus, { hygiene: 10, energy: -5 }, 5);
    },

    // Aktivitas Gunung
    camping: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk camping!");
        return;
      }
      changeStatus({ money: -25000 });
      applyOverTime(changeStatus, { happiness: 10, hygiene: -10 }, 10);
    },
    climbMountain: () => {
      applyOverTime(changeStatus, { energy: -20, hygiene: -10 }, 10);
    },
    collectFlora: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5
      );
    },
    enjoyNature: () => {
      applyOverTime(changeStatus, { happiness: 10 }, 5);
    },
    meditate: () => {
      applyOverTime(changeStatus, { happiness: 5, energy: 15 }, 5);
    },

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
    cleanKitchen: () => changeStatus({ hygiene: 10, energy: -5 }),
  };
}
