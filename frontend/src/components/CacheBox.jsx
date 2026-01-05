const CacheBox = ({ data, isMRU, isLRU }) => {
  return (
    <div className={`cache-box ${isMRU ? "mru" : ""} ${isLRU ? "lru" : ""}`}>
      <div>Key: {data.key}</div>
      <div>Val: {data.value}</div>
    </div>
  );
};

export default CacheBox;
