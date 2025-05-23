import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGameStatus } from "../utils/GameStatusProvider";
import { calculateDailyScore } from "../utils/scoreUtils";
import "../styles/ScorePage.css";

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
  const {
    status,
    inventory,
    changeStatus,
    updateActivity,
    fastForwardActivity,
  } = useGameStatus();
  console.log("SCORE PAGE MOUNTED", status?.time);

  const [scoreData, setScoreData] = useState(null);

  useEffect(() => {
    changeStatus({ weather: "clear", activity: "idle" }); //biar gif aktivitas sm cuaca buruk ga muncul di page inii
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    const result = calculateDailyScore({
      status,
      inventory,
      places: new Set(status.placesVisited || []),
      activities: status.activitiesDone || [],
    });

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
    itemScore = Math.min(itemScore, 30);

    result.details.itemScore = itemScore;
    result.score =
      result.details.statusScore +
      itemScore +
      result.details.placeScore +
      result.details.activityScore;

    setScoreData(result);

    const timer = setTimeout(() => {
      navigate("/LayoutGame");
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  if (!scoreData) return null;

  return (
    <div className="score-page">
      <h1>Skor Hari Ini</h1>
      <h2>
        {status.day}, {status.time}
      </h2>

      <div className="score-summary">
        <div className="score-row">
          <span className="score-label">Status Bar</span>
          <span className="score-value">{statusScore} / 40</span>
        </div>
        <div className="score-row">
          <span className="score-label">Item Didapat</span>
          <span className="score-value">{itemScore} / 30</span>
        </div>
        <div className="score-row">
          <span className="score-label">Tempat Dijelajahi</span>
          <span className="score-value">{locationScore} / 20</span>
        </div>
        <div className="score-row">
          <span className="score-label">Aktivitas</span>
          <span className="score-value">{activityScore} / 20</span>
        </div>

        <div className="score-total">Total: {totalScore} / 100</div>
      </div>

      <button className="next-button" onClick={handleNextDay}>
        Lanjut Hari Berikutnya
      </button>
    </div>
  );
};

export default ScorePage;
