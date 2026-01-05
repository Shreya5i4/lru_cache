import { useState } from "react";
import LRUCache from "./components/LRUCache";
import Controls from "./components/Controls";
import StatsPanel from "./components/StatsPanel";
import Complexity from "./components/Complexity";
import CacheBox from "./components/CacheBox";
import "./App.css";

const cache = new LRUCache(3); // Change capacity if you want

function App() {
  const [cacheState, setCacheState] = useState([]);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);

  const refresh = () => {
    setCacheState(cache.getState());
    setHits(cache.hits);
    setMisses(cache.misses);
  };

  const handlePut = (key, value) => {
    if (key !== "") {
      cache.put(key, value);
      refresh();
    }
  };

  const handleGet = (key) => {
    if (key !== "") {
      cache.get(key);
      refresh();
    }
  };

  return (
    <div className="app">
      <h2>LRU Cache Visualizer</h2>

      <Controls onPut={handlePut} onGet={handleGet} />
      <StatsPanel hits={hits} misses={misses} />
      <Complexity />

      <h3>Cache State (MRU → LRU)</h3>
      <div className="cache-container">
        {cacheState.map((item, index) => (
          <CacheBox
            key={item.key}
            data={item}
            isMRU={index === 0}
            isLRU={index === cacheState.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
