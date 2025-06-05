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
    dailyScores,
    setDailyScores,
  } = useGameStatus();

  const [scoreData, setScoreData] = useState(null);
  const navigate = useNavigate();

  // Tampilkan score screen
  useEffect(() => {
    setIsScoreVisible(true);
    return () => setIsScoreVisible(false);
  }, []);

  // Hitung skor hari ini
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
        itemScore += 4;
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

    const timer = setTimeout(() => navigate("/LayoutGame"), 30000);
    return () => clearTimeout(timer);
  }, []);

  // Tambahkan ke daftar skor harian jika belum ada
  useEffect(() => {
    if (scoreData) {
      setDailyScores((prev) => {
        const alreadyIncluded = prev.includes(scoreData.score);
        if (!alreadyIncluded) return [...prev, scoreData.score];
        return prev;
      });
    }
  }, [scoreData]);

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

      <div className="score-container">
        <div className="score-summary">
          <ScoreRow
            label="Status Bar"
            value={statusScore.toFixed(2)}
            max={30}
          />
          <ScoreRow
            label="Item Didapat"
            value={itemScore.toFixed(2)}
            max={30}
          />
          <ScoreRow
            label="Tempat Dijelajahi"
            value={placeScore.toFixed(2)}
            max={20}
          />
          <ScoreRow
            label="Aktivitas"
            value={activityScore.toFixed(2)}
            max={20}
          />
          <div className="score-total">Total: {todayScore} / 100</div>
          <div className="daily-scores-list">
            <h3>Riwayat Skor Harian:</h3>
            {dailyScores.map((score, index) => (
              <p key={index}>
                Hari {index + 1}: {score} / 100
              </p>
            ))}
          </div>
        </div>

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
