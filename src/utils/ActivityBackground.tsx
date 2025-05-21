import React from 'react';
import '../styles/ActivityBackground.css';
import { useGameStatus } from './GameStatusProvider';

const ActivityBackground: React.FC = () => {
  const { status } = useGameStatus();
  const { activity = 'idle', avatar } = status;

  const fileName = `${avatar}-${activity}.gif`;
  const backgroundPath = require(`../components/animation/${fileName}`);

  return (
    <div className="activity-background" style={{ backgroundImage: `url(${backgroundPath})` }}>
      {/* Children di-render di luar komponen ini */}
    </div>
  );
};

export default ActivityBackground;
