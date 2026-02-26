"use client";

import { useState } from "react";
import DashboardLayout from "@/components/templates/DashboardLayout";
import Input from "@/components/atoms/Input";
import ChartSelector from "@/components/molecules/ChartSelector";
import SalesChart from "@/components/organisms/SalesChart";

export default function DashboardPage() {
  const [chartType, setChartType] = useState("bar");
  const [threshold, setThreshold] = useState(0);

  return (
    <DashboardLayout>
      <div className="bg-white text-black p-6 rounded shadow space-y-4 ">
        <ChartSelector chartType={chartType} setChartType={setChartType} />

        <Input value={threshold} onChange={setThreshold} />

        <SalesChart chartType={chartType} threshold={threshold} />
      </div>
    </DashboardLayout>
  );
}
