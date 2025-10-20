import React from "react";

function TimeSelect({ onTimeSelect }) {
  const times = [
    { label: "2 Minutes", value: 120 },
    { label: "5 Minutes", value: 300 },
    { label: "10 Minutes", value: 600 },
  ];

  return (
    <div className="time-select">
      {times.map((t) => (
        <button key={t.value} onClick={() => onTimeSelect(t.value)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export default TimeSelect;
