import { useEffect, useState } from "react";

export function getTimeClass(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return "";
  const [hoursStr] = timeStr.split(":");
  const hours = Number(hoursStr);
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
  onFinish,
  isFastForwarded = false
) {
  if (isFastForwarded) {
    changeStatus(totalChanges);
    updateActivity("idle");
    if (onFinish) onFinish();
    return;
  }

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
    playSand: () => {
      applyOverTime(
        changeStatus,
        { happiness: 10, hygiene: -10 },
        5,
        "playsand",
        updateActivity,
        null,
        status.isFastForwarded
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
        updateActivity,
        null,
        status.isFastForwarded
      );
      changeStatus((prev) => {
        if ((prev.activitiesDone || []).includes("sunbathe")) return prev;
        return {
          ...prev,
          activitiesDone: [...(prev.activitiesDone || []), "sunbathe"],
        };
      });
    },
  };
}

export function calculateDailyScore({ status, inventory, places, activities }) {
  const avgStatus =
    (status.hunger + status.energy + status.hygiene + status.happiness) / 4;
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
