import { LineChart, Line, ResponsiveContainer } from "recharts";

interface PriceSparklineProps {
  data: { time: string; price: number }[];
  color?: string;
  height?: number;
}

export default function PriceSparkline({
  data,
  color = "#2D8A4E",
  height = 40,
}: PriceSparklineProps) {
  if (!data || data.length === 0) return null;

  return (
    <div style={{ width: 120, height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={2}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
