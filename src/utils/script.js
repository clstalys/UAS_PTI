import { useEffect, useState } from "react";

// Note: Add this import to your GameStatusProvider.js:
// import { fastForwardCurrentActivity } from "./script";

export function getTimeClass(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return "";
  const [hoursStr] = timeStr.split(":");
  const hours = Number(hoursStr);
  if (hours >= 6 && hours < 12) return "morning";
  if (hours >= 12 && hours < 16) return "afternoon";
  if (hours >= 16 && hours < 18) return "evening";
  return "night";
}

// Global variable to store active intervals for fast forward
let activeIntervals = new Map();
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
      activeIntervals.delete(activityName);
      updateActivity("idle");

      if (["sleep", "sleepHotel"].includes(activityName)) {
        changeStatus((prev) => {
          const timeStr = prev.time || "06:00";
          const [hoursStr, minutesStr] = timeStr.split(":");
          let hours = parseInt(hoursStr);
          let minutes = parseInt(minutesStr);
          hours = (hours + 2) % 24;
          const newTime = `${hours.toString().padStart(2, "0")}:${minutesStr}`;
          return { time: newTime };
        });
      }

      if (onFinish) onFinish();
    }
  }, interval);

  activeIntervals.set(activityName, {
    intervalId,
    totalChanges,
    currentStep,
    steps,
    perTickChanges,
    onFinish,
    updateActivity,
  });
}

// New function to handle fast forward
export function fastForwardCurrentActivity(changeStatus) {
  const currentActivity = Array.from(activeIntervals.keys())[0];
  if (!currentActivity) return false;

  const intervalData = activeIntervals.get(currentActivity);
  if (!intervalData) return false;

  // Clear the current interval
  clearInterval(intervalData.intervalId);

  // Calculate remaining changes and apply them immediately
  const remainingSteps = intervalData.steps - intervalData.currentStep;
  const remainingChanges = {};

  for (const key in intervalData.totalChanges) {
    const total = intervalData.totalChanges[key];
    if (typeof total === "number") {
      remainingChanges[key] = intervalData.perTickChanges[key] * remainingSteps;
    }
  }

  // Apply remaining changes immediately
  changeStatus(remainingChanges);

  // Clean up
  activeIntervals.delete(currentActivity);
  intervalData.updateActivity("idle");

  // Call onFinish if it exists
  if (intervalData.onFinish) {
    intervalData.onFinish();
  }

  return true;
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
        alert(
          "Tiket hotel dibeli seharga Rp100.000 dan ditambahkan ke item bar."
        );
        return;
      }

      navigate("/beach");

      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("visitHotel")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "visitHotel"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("playSand")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "playSand"],
        };
      });
    },
    sunbathe: () => {
      applyOverTime(
        changeStatus,
        { energy: 10, hygiene: -5 },
        5,
        "sunbathe",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("sunbathe")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "sunbathe"],
        };
      });
    },
    sightseeing: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10 },
        5,
        "sightseeing",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("sightseeing")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "sightseeing"],
        };
      });
    },
    buyDrink: () => {
      if (status.money < 3000) {
        alert("Uang kamu tidak cukup untuk beli minuman!");
        return;
      }
      changeStatus({ money: -3000 });
      applyOverTime(changeStatus, { hunger: 3 }, 3, "drink", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("buyDrink")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "buyDrink"],
        };
      });
    },
    buyFood: () => {
      if (status.money < 5000) {
        alert("Uang kamu tidak cukup untuk beli makanan!");
        return;
      }
      changeStatus({ money: -5000 });
      applyOverTime(changeStatus, { hunger: 5 }, 5, "eat", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("buyFood")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "buyFood"],
        };
      });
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
        alert("Apakah kamu mau membeli swimsuit?");
        alert("Swimsuit dibeli seharga 15.000 dan ditambahkan ke item bar.");
        return;
      }

      applyOverTime(
        changeStatus,
        { hygiene: -10, energy: -20, happiness: 10 },
        10,
        "swim",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("swim")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "swim"],
        };
      });
    },

    sleepHotel: () => {
      if (!useItem("hotel_ticket")) {
        alert("Kamu belum punya tiket hotel!");
        return;
      }
      applyOverTime(
        changeStatus,
        { energy: 20 },
        10,
        "sleep",
        updateActivity,
        () => {
          changeStatus((prev) => {
            const timeStr = prev.time || "06:00";
            const [hoursStr, minutesStr] = timeStr.split(":");
            let hours = parseInt(hoursStr);
            let minutes = parseInt(minutesStr);
            hours = (hours + 2) % 24;
            const newTime = `${hours
              .toString()
              .padStart(2, "0")}:${minutesStr}`;
            return { time: newTime };
          });
        }
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("sleepHotel")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "sleepHotel"],
        };
      });
    },
    bathHotel: () => {
      if (!useItem("hotel_ticket")) {
        alert("Kamu belum punya tiket hotel!");
        return;
      }
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("bathHotel")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "bathHotel"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("meTime")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "meTime"],
        };
      });
    },
    watch: () => {
      applyOverTime(changeStatus, { happiness: 5 }, 5, "watch", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("watch")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "watch"],
        };
      });
    },
    makeUp: () => {
      if (!useItem("cosmetics")) return;
      applyOverTime(changeStatus, { hygiene: 5 }, 5, "makeup", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("makeUp")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "makeUp"],
        };
      });
    },
    playGames: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, energy: -5 },
        5,
        "playGame",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("playGames")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "playGames"],
        };
      });
    },
    workOut: () => {
      applyOverTime(
        changeStatus,
        { energy: -10, hygiene: -5, hunger: -5 },
        5,
        "workout",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("workOut")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "workOut"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("brushTeeth")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "brushTeeth"],
        };
      });
    },
    cook: () => {
      applyOverTime(changeStatus, { energy: -5 }, 5, "cook", updateActivity);
      addItem("bento");
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("cook")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "cook"],
        };
      });
    },
    eatBento: () => {
      if (!useItem("bento")) return;
      applyOverTime(changeStatus, { hunger: 15 }, 5, "bento", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("eatBento")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "eatBento"],
        };
      });
    },
    cleanKitchen: () => {
      applyOverTime(
        changeStatus,
        { hygiene: 10, energy: -5 },
        5,
        "clean",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("cleanKitchen")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "cleanKitchen"],
        };
      });
    },
    sleep: () => {
      applyOverTime(
        changeStatus,
        { energy: 20 },
        10,
        "sleep",
        updateActivity,
        () => {
          changeStatus((prev) => {
            const timeStr = prev.time || "06:00";
            const [hoursStr, minutesStr] = timeStr.split(":");
            let hours = parseInt(hoursStr);
            let minutes = parseInt(minutesStr);
            hours = (hours + 2) % 24;
            const newTime = `${hours
              .toString()
              .padStart(2, "0")}:${minutesStr}`;
            return { time: newTime };
          });
        }
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("sleep")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "sleep"],
        };
      });
    },
    bath: () => {
      applyOverTime(changeStatus, { hygiene: 15 }, 5, "bath", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("bath")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "bath"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("camping")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "camping"],
        };
      });
    },
    climbMountain: () => {
      applyOverTime(
        changeStatus,
        { energy: -20, hygiene: -10 },
        10,
        "climb",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("climbMountain")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "climbMountain"],
        };
      });
    },
    collectFlora: () => {
      if (status?.hasCollect) {
        alert(
          "Kamu sudah pernah mengumpulkan flora di gunung. Tidak bisa lagi."
        );
        return;
      }
      if (!useItem("magnifier")) return;
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5,
        "flora1",
        updateActivity,
        () => {
          changeStatus({ hasCollect: true });
          addItem("semanggi");
          alert("Kamu mengumpulkan tumbuhan dan mendapatkan semanggi!");
        }
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("collectFlora1")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "collectFlora1"],
        };
      });
    },
    enjoyNature: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10 },
        5,
        "nature",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("enjoyNature")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "enjoyNature"],
        };
      });
    },
    meditate: () => {
      applyOverTime(
        changeStatus,
        { happiness: 5, energy: 15 },
        5,
        "meditate",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("meditate")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "meditate"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("cleanTemple")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "cleanTemple"],
        };
      });
    },
    ringBell: () => {
      applyOverTime(changeStatus, { energy: -2 }, 2, "bel", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("ringBell")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "ringBell"],
        };
      });
    },
    pray: () => {
      if (!useItem("bracelet")) return;
      applyOverTime(
        changeStatus,
        { happiness: 10, energy: 5 },
        5,
        "pray",
        updateActivity
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("pray")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "pray"],
        };
      });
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
          alert(
            "Kamu menggambar sesuatu dengan pensil dan mendapatkan picture!"
          );
        }
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("draw")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "draw"],
        };
      });
    },

    // Aktivitas Danau
    takePhoto: () => {
      if (!useItem("camera")) return;
      applyOverTime(changeStatus, { happiness: 3 }, 3, "photo", updateActivity);
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("takePhoto")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "takePhoto"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("picnic")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "picnic"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("boatRide")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "boatRide"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("duckRide")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "duckRide"],
        };
      });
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
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("readBook")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "readBook"],
        };
      });
    },
    collectFlora2: () => {
      if (status?.hasCollect2) {
        alert(
          "Kamu sudah pernah mengumpulkan flora di danau. Tidak bisa lagi."
        );
        return;
      }
      if (!useItem("magnifier")) return;
      applyOverTime(
        changeStatus,
        { happiness: 5, hygiene: -10, energy: -5 },
        5,
        "flora2",
        updateActivity,
        () => {
          changeStatus({ hasCollect2: true });
          addItem("rose");
          alert("Kamu mengumpulkan bunga dan mendapatkan rose!");
        }
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("collectFlora2")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "collectFlora2"],
        };
      });
    },
  };
}

export function calculateDailyScore({ status, inventory, places, activities }) {
  const hunger = status.hunger ?? 0;
  const energy = status.energy ?? 0;
  const hygiene = status.hygiene ?? 0;
  const happiness = status.happiness ?? 0;

  const avgStatus = (hunger + energy + hygiene + happiness) / 4;
  const statusScore = avgStatus >= 20 ? 30 * (avgStatus / 100) : 0;

  const itemCount = Object.keys(inventory).length;
  const itemScore = Math.min(itemCount, 30);

  const placeScore = Math.min(places.length, 20);
  const activityScore = Math.min(activities.length, 20);

  const totalScore = statusScore + itemScore + placeScore + activityScore;

  return {
    score: totalScore,
    details: { statusScore, itemScore, placeScore, activityScore },
  };
}
