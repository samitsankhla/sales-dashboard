"use client";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { salesData } from "@/data/salesData";

type Props = {
  chartType: string;
  threshold: number;
};

export default function SalesChart({ chartType, threshold }: Props) {
  const filteredData = salesData.filter((item) => item.sales >= threshold);

  return (
    <ResponsiveContainer width="100%" height={300}>
      {chartType === "bar" && (
        <BarChart data={filteredData}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="sales" fill="#2563eb" />
        </BarChart>
      )}

      {chartType === "line" && (
        <LineChart data={filteredData}>
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line dataKey="sales" stroke="#16a34a" />
        </LineChart>
      )}

      {chartType === "pie" && (
        <PieChart>
          <Tooltip />
          <Pie
            data={filteredData}
            dataKey="sales"
            nameKey="year"
            fill="#f97316"
            label
          />
        </PieChart>
      )}
    </ResponsiveContainer>
  );
}
