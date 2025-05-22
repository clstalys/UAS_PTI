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
  updateActivity,
  onFinish 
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
      if (onFinish) onFinish();
    }
  }, interval);
}

export function getGameActivities(
  changeStatus,
  status,
  updateActivity,
  addItem,
  useItem,
  navigate,
  inventory
) {
  return {
    // Aktivitas Pantai
    visitHotel: () => {
      const hasTicket = useItem("hotel_ticket");
      if (!hasTicket) {
        if (status.money < 100000) {
          alert("Uang kamu tidak cukup untuk membeli tiket hotel!");
          return;
        }
        changeStatus({ money: -100000 });
        addItem("hotel_ticket");
        alert("Tiket hotel dibeli seharga Rp100.000 dan ditambahkan ke item bar.");
        return;
      }
      navigate("/beach");
    },
    playSand: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -10 },
        5,
        "playsand",
        updateActivity
      );
      addItem("sandcastle");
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
      const hasSwimsuit = useItem("swimsuit");

      if (!hasSwimsuit) {
        if (status.money < 15000) {
          alert("Uang kamu tidak cukup untuk membeli swimsuit!");
          return;
        }

        changeStatus({ money: -15000 });
        addItem("swimsuit");
        alert("Swimsuit dibeli seharga 15.000 dan ditambahkan ke item bar.");
        return;
      }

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

    sleepHotel: () => {
      if (!useItem("hotel_ticket")) return;
      applyOverTime(changeStatus, { energy: 20 }, 10, "sleep", updateActivity);
    },
    bathHotel: () => {
      if (!useItem("hotel_ticket")) return;
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath", updateActivity);
    },
    buyTicket: () => {
      if (status.money >= 50000) {
        changeStatus({ money: -50000 });
        addItem("hotel_ticket");
        alert("Tiket hotel dibeli seharga 50.000 dan ditambahkan ke item bar.");
      } else {
        alert("Uang kamu tidak cukup untuk membeli tiket hotel!");
        return;
      }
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
      if (!useItem("cosmetics")) return;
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
      if (!useItem("toothbrush")) return;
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
      addItem("bento");
    },
    eatBento: () => {
      if (!useItem("bento")) return;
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
    sleep: () => {
      applyOverTime(changeStatus, { energy: 20 }, 10, "sleep", updateActivity);
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath", updateActivity);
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
      if (!useItem("magnifier")) return;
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
      if (status?.hasDrawn) {
          alert("Kamu sudah pernah menggambar di kuil. Tidak bisa lagi.");
          return;
        }
      if (!useItem("pencil")) return;
        applyOverTime(
          changeStatus,
          { happiness: 5 },
          5,
          "draw",
          updateActivity,
          () => {
            changeStatus({ hasDrawn: true });
            addItem("picture");
            alert("Kamu menggambar sesuatu dengan pensil dan mendapatkan picture!");
          }
        );
      },


    // Aktivitas Danau
    takePhoto: () => {
      if (!useItem("camera")) return;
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
      if (!useItem("book")) return;
      applyOverTime(
        changeStatus,
        { energy: 10, hunger: -5 },
        5,
        "book",
        updateActivity
      );
    },
    collectFlora2: () => {
      if (!useItem("magnifier")) return;
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5,
        "flora2",
        updateActivity
      );
      addItem("rose");
    },
  };
}

export function calculateDailyScore({ status, inventory, places, activities }) {
  const avgStatus = (status.hunger + status.energy + status.hygiene + status.happiness) / 4;
  const statusScore = avgStatus >= 20 ? 30 * (avgStatus / 100) : 0;

  const itemCount = Object.keys(inventory).length;
  const itemScore = Math.min(itemCount, 30);

  const placeScore = Math.min(places.length, 20);
  const activityScore = Math.min(activities.length, 20);

  const totalScore = statusScore + itemScore + placeScore + activityScore;

  return {
    score: totalScore,
    details: { statusScore, itemScore, placeScore, activityScore }
  };
}
