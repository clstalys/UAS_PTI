import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStatus } from "../utils/GameStatusProvider";
import { calculateDailyScore } from "../utils/scoreUtils";

const allItems = [
  "pencil",
  "book",
  "cosmetics",
  "bracelet",
  "camera",
  "magnifier",
  "toothbrush",
  "swimsuit",
  "hotel_ticket",
  "bento",
  "semanggi",
  "rose",
  "sandcastle",
  "picture",
];

const ScorePage = () => {
  console.log("SCORE PAGE MOUNTED", status?.time);
  const {
    status,
    inventory,
    changeStatus,
    updateActivity,
    fastForwardActivity,
  } = useGameStatus();
  const [scoreData, setScoreData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const result = calculateDailyScore({
      status,
      inventory,
      places: new Set(status.placesVisited || []),
      activities: status.activitiesDone || [],
    });

    // ✅ Hitung skor item di sini
    const collected = status.itemsCollected || [];
    const specialItem = "hotel_ticket";

    let itemScore = 0;
    collected.forEach((item) => {
      if (item === specialItem) {
        itemScore += 3;
      } else if (allItems.includes(item)) {
        itemScore += 2;
      }
    });
    itemScore = Math.min(itemScore, 30); // max 30 poin

    result.details.itemScore = itemScore;
    result.score =
      result.details.statusScore +
      itemScore +
      result.details.placeScore +
      result.details.activityScore;

    setScoreData(result);

    const timer = setTimeout(() => {
      navigate("/home");
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  if (!scoreData) return null;

  return (
    <div className="score-screen">
      <h2>Final Score for Today</h2>
      <ul>
        <li>Status Bar: {scoreData.details.statusScore.toFixed(1)} / 30</li>
        <li>Item: {scoreData.details.itemScore} / 30</li>
        <li>Tempat: {scoreData.details.placeScore} / 20</li>
        <li>Aktivitas: {scoreData.details.activityScore} / 20</li>
      </ul>
      <h3>Total Hari Ini: {scoreData.score.toFixed(1)} / 100</h3>
      <button onClick={() => navigate("/home")}>
        Lanjutkan ke Hari Berikutnya
      </button>
    </div>
  );
};

export default ScorePage;
