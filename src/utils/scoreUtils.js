export function calculateDailyScore({ status, inventory, places, activities }) {
  let score = 0;

  // 1. Status bar score (30)
  const averageStatus = (status.hunger + status.happiness + status.energy + status.hygiene) / 4;
  const statusScore = averageStatus >= 20 ? 30 * (averageStatus / 100) : 0;
  score += statusScore;

  // 2. Items collected score (30)
  const itemCount = Object.keys(inventory).length;
  const itemScore = Math.min(itemCount, 30); // assuming 1 point per item
  score += itemScore;

  // 3. Places explored score (20)
  const placeScore = Math.min(places.size, 20); // assuming Set or array of unique places
  score += placeScore;

  // 4. Activities done score (20)
  const activityScore = Math.min(activities.length, 20);
  score += activityScore;

  return {
    score,
    details: {
      statusScore,
      itemScore,
      placeScore,
      activityScore,
    },
  };
}
