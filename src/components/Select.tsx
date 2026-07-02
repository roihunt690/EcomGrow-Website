interface SelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

export function Select({ label, value, onChange, options }: SelectProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-lg border border-[#D9E2EC] bg-white text-[#0A0A0A] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200 appearance-none cursor-pointer"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
