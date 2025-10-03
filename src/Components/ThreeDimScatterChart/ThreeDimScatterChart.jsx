import React from "react";
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from "recharts";

const threeDimScatterChart = [
  { id: 1, name: "Aarif", x: 85, y: 78, z: 82, size: 91, total: 336, average: 84, rank: 5 },
  { id: 2, name: "Mitu", x: 92, y: 88, z: 79, size: 95, total: 354, average: 88.5, rank: 3 },
  { id: 3, name: "Sohan", x: 76, y: 72, z: 81, size: 69, total: 298, average: 74.5, rank: 8 },
  { id: 4, name: "Jannat", x: 88, y: 91, z: 84, size: 87, total: 350, average: 87.5, rank: 4 },
  { id: 5, name: "Rafi", x: 69, y: 65, z: 71, size: 74, total: 279, average: 69.75, rank: 9 },
  { id: 6, name: "Nabila", x: 95, y: 94, z: 89, size: 97, total: 375, average: 93.75, rank: 1 },
  { id: 7, name: "Rashed", x: 81, y: 77, z: 73, size: 85, total: 316, average: 79, rank: 6 },
  { id: 8, name: "Farhana", x: 73, y: 79, z: 76, size: 80, total: 308, average: 77, rank: 7 },
  { id: 9, name: "Imran", x: 64, y: 68, z: 70, size: 72, total: 274, average: 68.5, rank: 10 },
  { id: 10, name: "Anika", x: 90, y: 85, z: 92, size: 94, total: 361, average: 90.25, rank: 2 }
];

const ThreeDimScatterChart = () => {
  return (
    <div style={{ width: "100%", height: 500 }}>
      <ResponsiveContainer>
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid />
          <XAxis
            type="number"
            dataKey="x"
            name="Physics"
            unit=" marks"
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Chemistry"
            unit=" marks"
          />
          <ZAxis
            type="number"
            dataKey="z"
            range={[60, 400]}
            name="Biology"
            unit=" marks"
          />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            formatter={(value, name, props) => [value, name, props]}
            contentStyle={{ backgroundColor: "#f5f5f5", borderRadius: "10px" }}
          />
          <Legend />
          <Scatter
            name="Students"
            data={threeDimScatterChart}
            fill="#8884d8"
            shape="circle"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ThreeDimScatterChart;
