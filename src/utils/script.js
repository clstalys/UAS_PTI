import { useEffect, useState } from "react";

export function getTimeClass(timeStr) {
  const [hours] = timeStr.split(":").map(Number);
  if (hours >= 6 && hours < 12) return "morning";
  if (hours >= 12 && hours < 16) return "afternoon";
  if (hours >= 16 && hours < 18) return "evening";
  return "night";
}

export function getGameActivities(changeStatus, status) {
  return {
    // Aktivitas Pantai
    playSand: () => changeStatus({ happiness: 10, hygiene: -10 }),
    sunbathe: () => changeStatus({ energy: 10, hygiene: -5 }),
    sightseeing: () => changeStatus({ happiness: 10 }),
    buyDrink: () => {
      if (status.money < 3000) {
        alert("Uang kamu tidak cukup untuk beli minuman!");
        return;
      }
      changeStatus({ hunger: 3, money: -3000 });
    },
    buyFood: () => {
      if (status.money < 5000) {
        alert("Uang kamu tidak cukup untuk beli makanan!");
        return;
      }
      changeStatus({ hunger: 5, money: -5000 });
    },
    swim: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk berenang!");
        return;
      }
      changeStatus({ money: -25000, hygiene: -5, energy: -30, happiness: 10 });
    },
    sleep: () => changeStatus({ energy: 20 }),
    bath: () => changeStatus({ hygiene: 10 }),

    // Aktivitas Gunung
    camping: () => {
      if (status.money < 25000) {
        alert("Uang kamu tidak cukup untuk camping!");
        return;
      }
      changeStatus({ money: -25000, happiness: 10, hygiene: -10 });
    },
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
    watchTV: () => changeStatus({ happiness: 5 }),
    playGames: () => changeStatus({ happiness: 10, energy: -5 }),
    shower: () => changeStatus({ hygiene: 20 }),
    brushTeeth: () => changeStatus({ hygiene: 5 }),
    cook: () => changeStatus({ hunger: 15, energy: -5 }),
    cleanKitchen: () => changeStatus({ hygiene: 10, energy: -10 }),
  };
}
