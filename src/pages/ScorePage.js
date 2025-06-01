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
    setIsScoreVisible,
    nextDay,
    totalScore,
    addDailyScore,
  } = useGameStatus();

  const [scoreData, setScoreData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsScoreVisible(true);

    return () => setIsScoreVisible(false);
  }, []);

  useEffect(() => {
    changeStatus({ weather: "clear", activity: "idle" });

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
      result.details.placeScore +
      result.details.activityScore +
      itemScore;

    setScoreData(result);

    addDailyScore(result.score);

    const timer = setTimeout(() => navigate("/LayoutGame"), 30000);
    return () => clearTimeout(timer);
  }, []);

  if (!scoreData) return null;

  const { statusScore, itemScore, placeScore, activityScore } =
    scoreData.details;

  const todayScore = scoreData.score;

  return (
    <div className="score-page">
      <h1>Skor Hari Ini</h1>
      <h2>
        {status.day}, {status.time}
      </h2>

      <div className="score-summary">
        <ScoreRow label="Status Bar" value={statusScore} max={40} />
        <ScoreRow label="Item Didapat" value={itemScore} max={30} />
        <ScoreRow label="Tempat Dijelajahi" value={placeScore} max={20} />
        <ScoreRow label="Aktivitas" value={activityScore} max={20} />
        <div className="score-total">Total: {todayScore} / 100</div>
      </div>

      <h3>Total Skor Kumulatif: {totalScore}</h3>

      <button
        className="next-button"
        onClick={() => {
          nextDay();
          setIsScoreVisible(false);
          navigate("/LayoutGame");
        }}
      >
        Lanjut Hari Berikutnya
      </button>
    </div>
  );
};

const ScoreRow = ({ label, value, max }) => (
  <div className="score-row">
    <span className="score-label">{label}</span>
    <span className="score-value">
      {value} / {max}
    </span>
  </div>
);

export default ScorePage;
