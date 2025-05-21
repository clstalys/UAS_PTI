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
  activityName,
  updateActivity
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

  updateActivity(activityName);

  const intervalId = setInterval(() => {
    changeStatus(perTickChanges);
    currentStep++;
    if (currentStep >= steps) {
      clearInterval(intervalId);
      updateActivity("idle");
    }
  }, interval);
}

export function getGameActivities(changeStatus, status, updateActivity, addItem, useItem) {
  return {
    // Aktivitas Pantai
    playSand: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -10 },
        5,
        "playsand",
        updateActivity
      );
    },
    sunbathe: () => {
      applyOverTime(
        changeStatus,
        { energy: 10, hygiene: -5 },
        5,
        "sunbathe",
        updateActivity
      );
    },
    sightseeing: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10 },
        5,
        "sightseeing",
        updateActivity
      );
    },
    buyDrink: () => {
      if (status.money < 3000) {
        alert("Uang kamu tidak cukup untuk beli minuman!");
        return;
      }
      changeStatus({ money: -3000 });
      applyOverTime(changeStatus, { hunger: 3 }, 3, "drink", updateActivity);
    },
    buyFood: () => {
      if (status.money < 5000) {
        alert("Uang kamu tidak cukup untuk beli makanan!");
        return;
      }
      changeStatus({ money: -5000 });
      applyOverTime(changeStatus, { hunger: 5 }, 5, "eat", updateActivity);
    },
    swim: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk berenang!");
        return;
      }
      changeStatus({ money: -25000 });
      applyOverTime(
        changeStatus,
        { hygiene: -10, energy: -20, happiness: 10 },
        10,
        "swim",
        updateActivity
      );
    },
    sleep: () => {
      applyOverTime(changeStatus, { energy: 20 }, 10, "sleep", updateActivity);
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath", updateActivity);
    },

    // Aktivitas Rumah
    meTime: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5 },
        5,
        "metime",
        updateActivity
      );
    },
    watch: () => {
      applyOverTime(changeStatus, { happiness: 5 }, 5, "watch", updateActivity);
    },
    makeUp: () => {
      applyOverTime(changeStatus, { hygiene: 5 }, 5, "makeup", updateActivity);
    },
    playGames: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, energy: -5 },
        5,
        "playGame",
        updateActivity
      );
    },
    workOut: () => {
      applyOverTime(
        changeStatus,
        { energy: -10, hygiene: -5, hunger: -5 },
        5,
        "workout",
        updateActivity
      );
    },
    brushTeeth: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 5 },
        5,
        "brushteeth",
        updateActivity
      );
    },
    cook: () => {
      applyOverTime(changeStatus, { energy: -5 }, 5, "cook", updateActivity);
    },
    eatBento: () => {
      applyOverTime(changeStatus, { hunger: 15 }, 5, "bento", updateActivity);
    },
    cleanKitchen: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 10, energy: -5 },
        5,
        "clean",
        updateActivity
      );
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
        "camping",
        updateActivity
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
        "flora1",
        updateActivity
      );
    },
    enjoyNature: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10 },
        5,
        "nature",
        updateActivity
      );
    },
    meditate: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5, energy: 15 },
        5,
        "meditate",
        updateActivity
      );
    },

    //Aktivitas Kuil
    cleanTemple: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 10, money: 10000, energy: -10 },
        5,
        "cleanTemple",
        updateActivity
      );
    },
    ringBell: () => {
      applyOverTime(changeStatus, { energy: -2 }, 2, "bel", updateActivity);
    },
    pray: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, energy: 5 },
        5,
        "pray",
        updateActivity
      );
    },
    draw: () => {
      applyOverTime(changeStatus, { happiness: 5 }, 5, "draw", updateActivity);
    },

    // Aktivitas Danau
    takePhoto: () => {
      applyOverTime(changeStatus, { happiness: 3 }, 3, "photo", updateActivity);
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
        "picnic",
        updateActivity
      );
    },
    boatRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk naik perahu!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -5 },
        5,
        "boat",
        updateActivity
      );
    },
    duckRide: () => {
      if (status.money < 10000) {
        alert("Uang kamu tidak cukup untuk main bebek!");
        return;
      }
      changeStatus({ money: -10000 });
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -5 },
        5,
        "duck",
        updateActivity
      );
    },
    readBook: () => {
      applyOverTime(
        changeStatus,
        { energy: 10, hunger: -5 },
        5,
        "book",
        updateActivity
      );
    },
    collectFlora2: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5,
        "flora2",
        updateActivity
      );
    },
  };
}
