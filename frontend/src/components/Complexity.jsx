const Complexity = () => {
  return (
    <div className="complexity">
      <h3>Time & Space Complexity</h3>
      <ul>
        <li>get(key): O(1)</li>
        <li>put(key, value): O(1)</li>
        <li>Space Complexity: O(capacity)</li>
      </ul>
    </div>
  );
};

export default Complexity;
