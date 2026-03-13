"use client";

import { useState, useCallback, useId } from "react";
import { cn } from "@/lib/utils";

interface PriceSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  priceType: "per-day" | "hourly";
  onPriceTypeChange: (type: "per-day" | "hourly") => void;
}

export function PriceSlider({
  min,
  max,
  value,
  onChange,
  priceType,
  onPriceTypeChange,
}: PriceSliderProps) {
  const id = useId();
  const [localMin, setLocalMin] = useState(value[0]);
  const [localMax, setLocalMax] = useState(value[1]);

  const handleMinChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newMin = Math.min(Number(e.target.value), localMax - 10);
      setLocalMin(newMin);
      onChange([newMin, localMax]);
    },
    [localMax, onChange]
  );

  const handleMaxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newMax = Math.max(Number(e.target.value), localMin + 10);
      setLocalMax(newMax);
      onChange([localMin, newMax]);
    },
    [localMin, onChange]
  );

  const minPercent = ((localMin - min) / (max - min)) * 100;
  const maxPercent = ((localMax - min) / (max - min)) * 100;

  return (
    <div className="space-y-4">
      {/* Price Type Toggle */}
      <fieldset>
        <legend className="sr-only">Price type</legend>
        <div className="flex gap-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={`${id}-priceType`}
              checked={priceType === "per-day"}
              onChange={() => onPriceTypeChange("per-day")}
              className="sr-only peer"
            />
            <span
              className={cn(
                "flex size-4 items-center justify-center rounded-full border transition-colors",
                priceType === "per-day"
                  ? "border-[#1e5631]"
                  : "border-gray-300"
              )}
              aria-hidden="true"
            >
              {priceType === "per-day" && (
                <span className="size-2 rounded-full bg-[#1e5631]" />
              )}
            </span>
            <span className="text-sm text-gray-700">Per Day price</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={`${id}-priceType`}
              checked={priceType === "hourly"}
              onChange={() => onPriceTypeChange("hourly")}
              className="sr-only peer"
            />
            <span
              className={cn(
                "flex size-4 items-center justify-center rounded-full border transition-colors",
                priceType === "hourly"
                  ? "border-[#1e5631]"
                  : "border-gray-300"
              )}
              aria-hidden="true"
            >
              {priceType === "hourly" && (
                <span className="size-2 rounded-full bg-[#1e5631]" />
              )}
            </span>
            <span className="text-sm text-gray-700">Hourly Price</span>
          </label>
        </div>
      </fieldset>

      {/* Slider */}
      <div
        className="relative mt-6 h-2"
        role="group"
        aria-label="Price range slider"
      >
        {/* Track background */}
        <div className="absolute inset-0 rounded-full bg-gray-200" />
        
        {/* Active track */}
        <div
          className="absolute h-full rounded-full bg-[#1e5631]"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        {/* Min slider */}
        <input
          type="range"
          min={min}
          max={max}
          value={localMin}
          onChange={handleMinChange}
          aria-label="Minimum price"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={localMin}
          className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#1e5631] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:hover:shadow-md"
        />

        {/* Max slider */}
        <input
          type="range"
          min={min}
          max={max}
          value={localMax}
          onChange={handleMaxChange}
          aria-label="Maximum price"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={localMax}
          className="pointer-events-none absolute inset-0 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#1e5631] [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:hover:shadow-md"
        />
      </div>

      {/* Min/Max Display */}
      <div className="mt-4 flex gap-3">
        <div className="flex-1">
          <label htmlFor={`${id}-min`} className="text-xs text-gray-500">
            Min
          </label>
          <div
            id={`${id}-min`}
            className="mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          >
            SAR {localMin.toLocaleString()}
          </div>
        </div>
        <div className="flex-1">
          <label htmlFor={`${id}-max`} className="text-xs text-gray-500">
            Max
          </label>
          <div
            id={`${id}-max`}
            className="mt-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900"
          >
            SAR {localMax.toLocaleString()}+
          </div>
        </div>
      </div>
    </div>
  );
}
