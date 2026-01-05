const StatsPanel = ({ hits, misses }) => {
  const total = hits + misses;
  const hitRatio = total === 0 ? 0 : ((hits / total) * 100).toFixed(2);

  return (
    <div className="stats">
      <h3>Cache Statistics</h3>
      <p>Hits: {hits}</p>
      <p>Misses: {misses}</p>
      <p>Hit Ratio: {hitRatio}%</p>
    </div>
  );
};

export default StatsPanel;
