import { useState } from "react";

const Controls = ({ onPut, onGet }) => {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  return (
    <div className="controls" style={{ marginBottom: "20px" }}>
      <h3>Cache Controls</h3>

      <input
        type="number"
        placeholder="Key"
        value={key}
        onChange={(e) => setKey(e.target.value)}
      />

      <input
        type="number"
        placeholder="Value (for PUT)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={() => onPut(Number(key), Number(value))}>
          PUT
        </button>

        <button onClick={() => onGet(Number(key))} style={{ marginLeft: "10px" }}>
          GET
        </button>
      </div>
    </div>
  );
};

export default Controls;
