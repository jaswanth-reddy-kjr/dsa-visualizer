import React, { useEffect, useRef, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useTheme } from '@/contexts/ThemeContext.jsx';

const ComplexityGraph = ({ data }) => {
  const { theme } = useTheme();
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const labels = data?.labels || [10, 50, 100];

  const chartData = labels.map((label, index) => {
    const row = { n: label };

    data?.datasets?.forEach((dataset, datasetIndex) => {
      row[`line_${datasetIndex}`] = dataset.data[index];
    });

    return row;
  });

  const isDark = theme === 'dark';

  const gridColor = isDark ? '#334155' : '#e2e8f0';
  const textColor = isDark ? '#f8fafc' : '#0f172a';
  const tooltipBg = isDark ? '#0f172a' : '#ffffff';

  const colors = ['#22c55e', '#eab308', '#ef4444'];

  return (
    <div
      ref={containerRef}
      className="w-full h-[500px] bg-card border rounded-2xl p-4 md:p-8 shadow-sm transition-colors duration-300"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 30, left: 10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="4 4" stroke={gridColor} vertical={false} />

          <XAxis
            dataKey="n"
            stroke={textColor}
            tick={{ fill: textColor, fontSize: 14, fontWeight: 500 }}
            tickMargin={12}
            axisLine={{ stroke: gridColor, strokeWidth: 2 }}
            label={{
              value: 'Input Size (n)',
              position: 'bottom',
              fill: textColor,
              fontSize: 16,
              fontWeight: 600,
              offset: 0
            }}
          />

          <YAxis
  stroke={textColor}
  tick={{ fill: textColor, fontSize: 14, fontWeight: 500 }}
  tickMargin={12}
  domain={[0, 100]}
  axisLine={{ stroke: gridColor, strokeWidth: 2 }}
  label={{
    value: 'Growth Rate',
    angle: -90,
    position: 'insideLeft',
    fill: textColor,
    fontSize: 16,
    fontWeight: 600,
    offset: -5
  }}
/>

          <Tooltip
            contentStyle={{
              backgroundColor: tooltipBg,
              borderColor: gridColor,
              borderRadius: '12px',
              color: textColor
            }}
            itemStyle={{ fontWeight: 600 }}
          />

          <Legend verticalAlign="top" height={60} />

          {data?.datasets?.map((dataset, index) => (
            <Line
              key={index}
              isAnimationActive={isVisible}
              animationBegin={index * 200}
              animationDuration={1500}
              animationEasing="ease-out"
              type="monotone"
              dataKey={`line_${index}`}
              name={dataset.label}
              stroke={colors[index] || '#0ea5e9'}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ComplexityGraph;