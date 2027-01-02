//File name: StopwatchControls.jsx
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains the stopwatch controls component for the stopwatch React project.

import styles from "./StopwatchControls.module.css";

function StopwatchControls({ isRunning, toggle, reset, recordLap })
{
  const primaryLabel = isRunning ? "Pause" : "Start";

  return (
    <div className={styles.controls} role="group" aria-label="Stopwatch controls">
      <button
        type="button"
        onClick={toggle}
        className={`${styles.button} ${styles.primary}`}
        aria-label={`${primaryLabel} stopwatch`}
      >
        {primaryLabel}
      </button>

      <button
        type="button"
        onClick={recordLap}
        disabled={!isRunning}
        className={`${styles.button} ${styles.secondary}`}
        aria-label="Record lap"
      >
        Lap
      </button>

      <button
        type="button"
        onClick={reset}
        className={`${styles.button} ${styles.tertiary}`}
        aria-label="Reset stopwatch"
      >
        Reset
      </button>
    </div>
  );
};

export default StopwatchControls;
