//File name: lapHelpers.jsx
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains a lap helper functions built for the stopwatch React project.

const LAP_STORAGE_KEY = "stopwatch-app-laps"; //Key for browser localStorage.

export function loadStoredLaps()
{
    try
    {
        const savedLaps = localStorage.getItem(LAP_STORAGE_KEY);
        if (!savedLaps)
        {
            return [];
        }

        const parsedLaps = JSON.parse(savedLaps);
        if (!Array.isArray(parsedLaps))
        {
            return [];
        }

        return parsedLaps.filter(lap =>
            typeof lap === "number" &&
            Number.isFinite(lap) &&
            lap >= 0
        );
    }
    catch
    {
        console.warn("Unable to restore saved laps!");
        return [];
    }
}
export function persistLaps(laps)
{
    try
    {
        localStorage.setItem(LAP_STORAGE_KEY, JSON.stringify(laps));
    }
    catch
    {
        console.warn("Unable to persist laps!");
    }
}
