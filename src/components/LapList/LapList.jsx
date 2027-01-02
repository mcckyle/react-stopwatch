//File name: LapList.jsx
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains the laps component for the stopwatch React project.

import React, { useState, useEffect, useMemo } from "react";
import { formatTime } from "../../utils/formatTime";

import styles from "./LapList.module.css";

//Format a lap duration for compact display.
function formatLapTime({
  hours,
  minutes,
  seconds,
  centiSeconds
})
{
  return [
    Number(hours) > 0 ? `${hours}:` : "",
    `${minutes}:${seconds}.${centiSeconds}`
  ].join("");
}

function LapList({ laps, onClear, onDelete })
{
  const [confirmClear, setConfirmClear] = useState(false);
  const hasComparableLaps = laps.length > 1;

  //Calculate lap durations and comparison values
  const { durations, fastestLap, slowestLap } = useMemo(() =>
  {
    const durations = laps.map((lap, index) =>
      lap - (laps[index + 1] ?? 0)
    );

    if (!durations.length)
    {
      return { durations, fastestLap: 0, slowestLap: 0 };
    }

    return {
      durations,
      fastestLap: Math.min(...durations),
      slowestLap: Math.max(...durations)
    };
  }, [laps]);

  //Reset confirmation when lap history changes.
  useEffect(() => {
    setConfirmClear(false);
  }, [laps]);

  //Require confirmation before clearing history.
  const handleClearClick = () =>
  {
    if (!confirmClear)
    {
      setConfirmClear(true);
      return;
    }

    onClear();
  };

  if (!laps.length)
  {
    return null;
  }

  return (
    <section className={styles.lapList} aria-label="Lap history">
      <header className={styles.header}>
        <div className={styles.heading}>
          <span className={styles.title}>Lap history</span>
          <span className={styles.count}>{laps.length}</span>
        </div>

        <button
          type="button"
          className={`${styles.clearButton} ${
            confirmClear ? styles.confirm : ""
          }`}
          onClick={handleClearClick}
          aria-label={confirmClear ? "Confirm clearing all laps" : "Clear all laps"}
          aria-describedby={confirmClear ? "clear-laps-hint" : undefined}
        >
          {confirmClear ? "Confirm" : "Clear"}
        </button>

        {confirmClear && (
          <span id="clear-laps-hint" className={styles.srOnly} role="status">
            Activate again to permanently clear all recorded laps.
          </span>
        )}
      </header>

      <ul className={styles.rows} aria-label="Recorded laps">
        {laps.map((lap, index) =>
        {
          const lapNumber = laps.length - index;
          const duration = durations[index];

          const formattedLap = formatTime(lap, true);
          const formattedDuration = formatTime(duration, true);

          const fullTime = formatLapTime(formattedLap);
          const deltaTime = `+${formatLapTime(formattedDuration)}`;

          const isLatest = index === 0;
          const isFastest = (hasComparableLaps) && (duration === fastestLap);
          const isSlowest = (hasComparableLaps) && (duration === slowestLap);

          const comparisonLabel = [
            isFastest ? "fastest lap" : null,
            isSlowest ? "slowest lap" : null,
          ].filter(Boolean).join(" and ");
          const rowClassName = [
            styles.lap,
            isLatest && styles.latest,
            isFastest && styles.fastest,
            isSlowest && styles.slowest
          ].filter(Boolean).join(" ");

          return (
            <li key={`${lap}-${lapNumber}`} className={rowClassName}>
              <span className={styles.lapLabel}>
                <span aria-hidden="true">{lapNumber}</span>
                <span className={styles.srOnly}>
                  {`Lap ${lapNumber}`}
                </span>
              </span>
              <span className={styles.lapTime}>{fullTime}</span>
              <span
                className={styles.lapDelta}
                aria-label={`${comparisonLabel ? `${comparisonLabel}. ` : ""}Lap duration ${deltaTime}`}
              >
                {deltaTime}
              </span>
              <button
                type="button"
                className={styles.delete}
                onClick={() => onDelete(index)}
                aria-label={`Delete lap ${lapNumber}`}
              >
                <span aria-hidden="true">×</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default LapList;
