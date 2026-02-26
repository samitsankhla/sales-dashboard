type InputProps = {
  value: number;
  onChange: (value: number) => void;
};

export default function Input({ value, onChange }: InputProps) {
  return (
    <input
      type="number"
      className="border rounded px-3 py-2 w-full"
      placeholder="Enter sales threshold"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
