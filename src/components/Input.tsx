import { ReactNode } from 'react';

interface InputProps {
  label: string;
  type?: string;
  value: string | number;
  onChange: (value: string) => void;
  placeholder?: string;
  suffix?: ReactNode;
}

export function Input({ label, type = 'text', value, onChange, placeholder, suffix }: InputProps) {
  return (
    <div className="mb-6">
      <label className="block text-sm font-600 text-[#0A0A0A] mb-3">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-lg border border-[#D9E2EC] bg-white text-[#0A0A0A] placeholder-[#8CA9C0] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#113A63]/20 transition-colors duration-200"
        />
        {suffix && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8CA9C0]">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
}
