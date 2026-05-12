import React from "react";

export interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  label?: string;
}

export default function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  label = "Date Range",
}: DateRangePickerProps) {
  return (
    <div className="date-range-picker">
      {label && <label className="picker-label">{label}</label>}
      <div className="picker-inputs">
        <div className="input-group">
          <span className="input-label">From</span>
          <input
            type="date"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
            className="date-input"
          />
        </div>
        <span className="separator">→</span>
        <div className="input-group">
          <span className="input-label">To</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
            className="date-input"
          />
        </div>
      </div>

      <style jsx>{`
        .date-range-picker {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .picker-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--foreground);
        }

        .picker-inputs {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          transition: all var(--transition-base);
        }

        .picker-inputs:focus-within {
          border-color: var(--primary-500);
          box-shadow: 0 0 0 3px var(--primary-100);
        }

        [data-theme="dark"] .picker-inputs:focus-within {
          box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .input-label {
          font-size: 0.75rem;
          font-weight: 500;
          color: var(--foreground-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .date-input {
          border: none;
          background: transparent;
          color: var(--foreground);
          font-size: 0.875rem;
          font-weight: 500;
          outline: none;
          cursor: pointer;
          font-family: inherit;
        }

        .date-input::-webkit-calendar-picker-indicator {
          cursor: pointer;
          filter: var(--theme-filter, invert(0));
        }

        [data-theme="dark"] .date-input::-webkit-calendar-picker-indicator {
          filter: invert(1);
        }

        .separator {
          color: var(--foreground-tertiary);
          font-weight: 600;
        }

        @media (max-width: 640px) {
          .picker-inputs {
            flex-direction: column;
            align-items: stretch;
          }

          .separator {
            transform: rotate(90deg);
          }
        }
      `}</style>
    </div>
  );
}
