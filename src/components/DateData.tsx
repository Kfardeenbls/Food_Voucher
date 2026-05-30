import { useVoucher } from "@/context/VoucherContext";
import { inputClass, MONTHS, YEARS } from "@/lib/support";
import { useState } from "react";

const DateData = () => {
  const { dateData, setDateData } = useVoucher();
  const [savedSection, setSavedSection] = useState<string | null>(null);

  return (
    <div className="mt-4 space-y-4" onClick={(e) => e.stopPropagation()}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="space-y-2 text-slate-200">
          <span className="text-sm text-slate-400">Month</span>
          <select
            value={dateData.month}
            onChange={(event) =>
              setDateData({ ...dateData, month: event.target.value })
            }
            className={inputClass}
          >
            <option value="" disabled>
              Select month
            </option>
            {MONTHS.map((month) => (
              <option key={month} value={month}>
                {month}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-slate-200">
          <span className="text-sm text-slate-400">Year</span>
          <select
            value={dateData.year}
            onChange={(event) =>
              setDateData({ ...dateData, year: event.target.value })
            }
            className={inputClass}
          >
            <option value="" disabled>
              Select year
            </option>
            {YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setDateData({ ...dateData });
            setSavedSection("date");
            setTimeout(() => setSavedSection(null), 2000);
          }}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
        >
          Save Date
        </button>
      </div>
      {savedSection === "date" && (
        <p className="text-green-400 text-sm mt-2">Saved successfully</p>
      )}
    </div>
  );
};

export default DateData;
