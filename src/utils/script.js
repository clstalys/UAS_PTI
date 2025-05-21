import { useEffect, useState } from "react";

export function getTimeClass(timeStr) {
  const [hours] = timeStr.split(":").map(Number);
  if (hours >= 6 && hours < 12) return "morning";
  if (hours >= 12 && hours < 16) return "afternoon";
  if (hours >= 16 && hours < 18) return "evening";
  return "night";
}

export function applyOverTime(
  changeStatus,
  totalChanges,
  durationInSeconds,
  activityName
) {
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

  changeStatus({ activity: activityName });

  const intervalId = setInterval(() => {
    changeStatus(perTickChanges);
    currentStep++;

    if (currentStep >= steps) {
      clearInterval(intervalId);
      changeStatus({ activity: "idle" });
    }
  }, interval);
}

export function getGameActivities(changeStatus, status) {
  return {
    // Aktivitas Pantai
    playSand: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -10 },
        5,
        "playsand"
      );
    },
    sunbathe: () => {
      applyOverTime(changeStatus, { energy: 10, hygiene: -5 }, 5, "sunbathe");
    },
    sightseeing: () => {
      applyOverTime(changeStatus, { happiness: 10 }, 5, "sightseeing");
    },
    buyDrink: () => {
      if (status.money < 3000) {
        alert("Uang kamu tidak cukup untuk beli minuman!");
        return;
      }
      changeStatus({ money: -3000 });
      applyOverTime(changeStatus, { hunger: 3 }, 3, "drink");
    },
    buyFood: () => {
      if (status.money < 5000) {
        alert("Uang kamu tidak cukup untuk beli makanan!");
        return;
      }
      changeStatus({ money: -5000 });
      applyOverTime(changeStatus, { hunger: 5 }, 5, "eat");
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
        10,
        "swim"
      );
    },
    sleep: () => {
      applyOverTime(changeStatus, { energy: 20 }, 10, "sleep");
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath");
    },

    // aktivitas rumah
    meTime: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5, "metime");
    },
    watch: () => {
      applyOverTime(changeStatus, { hapiness: 5 }, 5, "watch");
    },
    makeUp: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5, "makeup");
    },
    playGames: () => {
      applyOverTime(changeStatus, { hapiness: 10, energy: -5 }, 5, "playGame");
    },
    workOut: () => {
      applyOverTime(
        changeStatus,
        { energy: -10, hygiene: -5, hunger: -5 },
        5,
        "workout"
      );
    },
    brushTeeth: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5, "brushteeth");
    },
    cook: () => {
      applyOverTime(changeStatus, { energy: -5 }, 5, "cook");
    },
    eatBento: () => {
      applyOverTime(changeStatus, { hunger: 15 }, 5, "bento");
    },
    cleanKitchen: () => {
      applyOverTime(changeStatus, { hygiene: 10, energy: -5 }, 5, "clean");
    },

    // Aktivitas Gunung
    camping: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk camping!");
        return;
      }
      changeStatus({ money: -25000 });
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -10 },
        10,
        "camping"
      );
    },
    climbMountain: () => {
      applyOverTime(changeStatus, { energy: -20, hygiene: -10 }, 10, "climb");
    },
    collectFlora: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5,
        "flora1"
      );
    },
    enjoyNature: () => {
      applyOverTime(changeStatus, { happiness: 10 }, 5, "nature");
    },
    meditate: () => {
      applyOverTime(changeStatus, { happiness: 5, energy: 15 }, 5, "meditate");
    },

    //Aktivitas kuil
    cleanTemple: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 10, money: 10000, energy: -10 },
        5,
        "cleanTemple"
      );
    },
    ringBell: () => {
      applyOverTime(changeStatus, { energy: -2 }, 2, "bel");
    },
    pray: () => {
      applyOverTime(changeStatus, { happiness: 10, energy: 5 }, 5, "pray");
    },
    draw: () => {
      applyOverTime(changeStatus, { happiness: 5 }, 5, "draw");
    },

    // Aktivitas Danau
    takePhoto: () => {
      applyOverTime(changeStatus, { happiness: 3 }, 3, "photo");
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
        10,
        "picnic"
      );
    },
    boatRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk naik perahu!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(changeStatus, { happiness: 10, hygiene: -5 }, 5, "boat");
    },
    duckRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk main bebek!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(changeStatus, { happiness: 10, hygiene: -5 }, 5, "duck");
    },
    readBook: () => {
      applyOverTime(changeStatus, { energy: 10, hunger: -5 }, 5, "book");
    },
  };
}
