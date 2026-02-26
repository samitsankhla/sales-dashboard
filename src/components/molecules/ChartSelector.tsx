type Props = {
  chartType: string;
  setChartType: (type: string) => void;
};

export default function ChartSelector({ chartType, setChartType }: Props) {
  return (
    <div className="flex gap-2">
      {["bar", "line", "pie"].map((type) => (
        <button
          key={type}
          onClick={() => setChartType(type)}
          className={`px-4 py-2 rounded ${
            chartType === type ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          {type.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
