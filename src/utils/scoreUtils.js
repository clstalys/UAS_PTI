export function calculateDailyScore({ status, inventory, places, activities }) {
  let score = 0;
  const details = {};

  let statusScore = 30;
  if (status.hunger < 20) statusScore -= 1;
  if (status.happiness < 20) statusScore -= 1;
  if (status.energy < 20) statusScore -= 1;
  if (status.hygiene < 20) statusScore -= 1;
  details.statusScore = statusScore;
  score += statusScore;

  const specialItem = "hotel_ticket";
  let itemScore = 0;
  const collected = status.itemsCollected || [];
  collected.forEach((item) => {
    if (item === specialItem) itemScore += 3;
    else if (inventory[item] > 0) itemScore += 2;
  });
  itemScore = Math.min(itemScore, 30);
  details.itemScore = itemScore;
  score += itemScore;

  const placeScore = Math.min((status.placesVisited || []).length * 4, 20);
  details.placeScore = placeScore;
  score += placeScore;

  const activityScore = Math.min(
    (status.activitiesDone || []).length * 0.5 + 2,
    20
  );
  details.activityScore = activityScore;
  score += activityScore;

  return {
    score,
    details,
  };
}
