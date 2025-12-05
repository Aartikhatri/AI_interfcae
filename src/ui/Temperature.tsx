import { useState } from "react";

const Temperature = () =>{
      const [temperature, setTemperature] = useState(0.7);
      const [maxTokens, setMaxTokens] = useState(150);
    return (
      <>
        <div className="p-2 md:p-3 border rounded">
          <div className="text-sm font-medium mb-2">Parameters</div>
          <div className="flex gap-2">
            <label className="text-xs">
              Temperature: {temperature.toFixed(2)}
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
            />
          </div>
          <div className="flex gap-2">
            <label className="text-xs mt-2 ">Max tokens: {maxTokens}</label>
            <input
              type="range"
              min="10"
              max="1024"
              step="1"
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
            />
          </div>
        </div>
      </>
    );
}
export default Temperature