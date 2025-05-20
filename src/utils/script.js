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
        { hygiene: -5, energy: -20, happiness: 10 },
        10
      );
    },
    sleep: () => {
      applyOverTime(changeStatus, { energy: 20 }, 10);
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 15 }, 5);
    },

    // aktivitas rumah
    meTime: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5);
    },
    watchTV: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5);
    },
    makeUp: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5);
    },
    playGames: () => {
      applyOverTime(changeStatus, { hapiness: 10, energy: -5 }, 5);
    },
    workOut: () => {
      applyOverTime(changeStatus, { energy: -10, hygiene: -5, hunger: -5 }, 5);
    },
    brushTeeth: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5);
    },
    cook: () => {
      applyOverTime(changeStatus, { energy: -5 }, 5);
    },
    eatBento: () => {
      applyOverTime(changeStatus, { hunger: 15 }, 5);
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

    //Aktivitas kuil
    cleanTemple: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 10, money: 10000, energy: -10 },
        5
      );
    },
    ringBell: () => {
      applyOverTime(changeStatus, { energy: -2 }, 2);
    },
    pray: () => {
      applyOverTime(changeStatus, { happiness: 10, energy: 5 }, 5);
    },
    draw: () => {
      applyOverTime(changeStatus, { happiness: 5 }, 5);
    },

    // Aktivitas Danau
    takePhoto: () => {
      applyOverTime(changeStatus, { happiness: 3 }, 3);
    },
    picnic: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk piknik!");
        return;
      }
      changeStatus({ money: -25000 });
      applyOverTime(
        changeStatus,
        { happiness: 10, hunger: 10, hygiene: -10 },
        10
      );
    },
    boatRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk naik perahu!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(changeStatus, { happiness: 10, hygiene: -5 }, 5);
    },
    duckRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk main bebek!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(changeStatus, { happiness: 10, hygiene: -5 }, 5);
    },
    readBook: () => {
      applyOverTime(changeStatus, { energy: 10, hunger: -5 }, 5);
    },
    sleepCabin: () => {
      applyOverTime(changeStatus, { energy: 15 }, 5);
    },
  };
}
