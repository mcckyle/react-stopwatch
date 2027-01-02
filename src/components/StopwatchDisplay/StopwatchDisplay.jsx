//File name: StopwatchDisplay.jsx
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains the stopwatch display component for the stopwatch React project.

import { formatUnit, formatTime } from "../../utils/formatTime";
import styles from "./StopwatchDisplay.module.css";

//Render individually addressable clock digits.
function renderDigits(value, prefix)
{
  return [...value].map((digit, index) => (
    <span
      key={`${prefix}-${index}`}
      className={styles.digit}
      data-testid="digit" //For testing purposes...
      aria-hidden="true"
    >
      {digit}
    </span>
  ));
};

function StopwatchDisplay({ time })
{
  const { hours, minutes, seconds, centiSeconds } = formatTime(time, true);
  const showHours = Number(hours) > 0;

  //Accessible representation of the stopwatch time.
  const accessibleTime = [
    showHours ? formatUnit(hours, "hour", "hours") : null,
    formatUnit(minutes, "minute", "minutes"),
    formatUnit(seconds, "second", "seconds"),
    formatUnit(centiSeconds, "centisecond", "centiseconds")
  ].filter(Boolean).join(", ");

  //ISO 8601 duration representation.
  const dateTime =
    `PT${Number(hours)}H${Number(minutes)}M` +
    `${Number(seconds)}.${centiSeconds}S`;

  return (
    <div className={styles.display}>
      <time
        className={styles.time}
        role="timer"
        aria-live="off" //OFF - Constant updates can become noisy...
        dateTime={dateTime}
      >
        <span className={styles.srOnly}>{accessibleTime}</span>
        <span
          className={`${styles.row} ${showHours ? styles.rowWithHours : ""}`}
          aria-hidden="true"
        >
          {showHours && (
            <>
              <span className={styles.group}>{renderDigits(hours, "hours")}</span>
              <span className={styles.separator}>:</span>
            </>
          )}
          <span className={styles.group}>{renderDigits(minutes, "minutes")}</span>
          <span className={styles.separator}>:</span>
          <span className={styles.group}>{renderDigits(seconds, "seconds")}</span>
          <span className={styles.separator}>.</span>
          <span className={styles.centi}>{renderDigits(centiSeconds, "centiseconds")}</span>
        </span>
      </time>
    </div>
  );
};

export default StopwatchDisplay;
