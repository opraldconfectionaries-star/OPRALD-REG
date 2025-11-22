import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-slate-700 mb-1.5">
      {label}
    </label>
    <input
      className={`w-full px-4 py-2.5 rounded-lg border bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all duration-200 ${
        error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200'
      } ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
  error?: string;
  placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, placeholder = "Select an option", ...props }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-slate-700 mb-1.5">
      {label}
    </label>
    <div className="relative">
      <select
        className={`w-full px-4 py-2.5 rounded-lg border bg-white text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all duration-200 ${
          error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-slate-200'
        }`}
        {...props}
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
        <svg className="h-4 w-4 fill-current" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

interface RadioGroupProps {
  label: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({ label, name, options, value, onChange, error }) => (
  <div className="w-full">
    <label className="block text-sm font-medium text-slate-700 mb-3">
      {label}
    </label>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {options.map((option) => (
        <label
          key={option}
          className={`relative flex cursor-pointer rounded-lg border p-4 shadow-sm focus:outline-none transition-all duration-200 ${
            value === option
              ? 'border-brand-500 ring-1 ring-brand-500 bg-brand-50'
              : 'border-slate-200 bg-white hover:bg-slate-50'
          }`}
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={value === option}
            onChange={(e) => onChange(e.target.value)}
            className="sr-only"
          />
          <span className="flex items-center">
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                value === option ? 'border-brand-500' : 'border-slate-300'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full bg-brand-500 transition-transform duration-200 ${
                  value === option ? 'scale-100' : 'scale-0'
                }`}
              />
            </span>
            <span className={`ml-3 text-sm font-medium ${value === option ? 'text-brand-900' : 'text-slate-900'}`}>
              {option}
            </span>
          </span>
        </label>
      ))}
    </div>
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);

interface CheckboxProps {
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange, error }) => (
  <div className="w-full">
    <div className="flex items-start">
      <div className="flex h-5 items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
        />
      </div>
      <div className="ml-3 text-sm">
        <label className="font-medium text-slate-700">
          {label}
        </label>
      </div>
    </div>
    {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
  </div>
);
