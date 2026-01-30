import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

const MiniChart = ({ data, isPositive, animate = true }) => {
  const [displayData, setDisplayData] = useState(data.slice(0, 1));

  useEffect(() => {
    if (!animate) {
      setDisplayData(data);
      return;
    }

    let index = 1;
    const interval = setInterval(() => {
      if (index <= data.length) {
        setDisplayData(data.slice(0, index));
        index++;
      } else {
        // Reset and loop
        index = 1;
        setDisplayData(data.slice(0, 1));
      }
    }, 150);

    return () => clearInterval(interval);
  }, [data, animate]);

  const strokeColor = isPositive ? '#22c55e' : '#ef4444';

  return (
    <div className="h-12 w-24">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={displayData}>
          <YAxis domain={['dataMin', 'dataMax']} hide />
          <Line
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MiniChart;
