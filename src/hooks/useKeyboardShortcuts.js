//File name: useKeyboardShortcuts.js
//Author: Kyle McColgan
//Date: 1 January 2027
//Description: This file contains the keyboard shortcut implememtation for the stopwatch React project.

import { useEffect } from "react";

const EDITABLE_SELECTOR = [
    "input",
    "textarea",
    "select",
    '[contenteditable="true"]'
].join(", ");
const INTERACTIVE_SELECTOR = [
    "button",
    "a",
    '[role="button"]'
].join(", ");

//Identify editable interaction targets.
function isEditableTarget(target)
{
    return (target instanceof HTMLElement && (target.isContentEditable || target.closest(EDITABLE_SELECTOR) !== null));
}

//Identify native interaction controls.
function isInteractiveTarget(target)
{
    return ((target instanceof HTMLElement) && (target.closest(INTERACTIVE_SELECTOR) !== null));
}

//Identify dialog interactions.
function isDialogTarget(target)
{
    return ((target instanceof HTMLElement) && (target.closest('[role="dialog"]') !== null));
}

export function useKeyboardShortcuts({ onToggle, onReset, onLap, onOpenHelp }) {
    useEffect(() =>
    {
        function handleKeyDown(event)
        {
            //Ignore IME composition (important for international inputs).
            if ((event.defaultPrevented) || (event.repeat) || (event.isComposing) || (event.metaKey) || (event.ctrlKey) || (event.altKey))
            {
                return;
            }

            const { target } = event;

            //Respect text editing and dialog interactions.
            if ((isEditableTarget(target)) || (isInteractiveTarget(target)) || (isDialogTarget(target)))
            {
                return;
            }

            switch (event.code)
            {
                case "Space":
                {
                    event.preventDefault(); //Prevent page scroll.
                    onToggle();
                    break;
                }
                case "KeyL":
                {
                    onLap();
                    break;
                }
                case "KeyR":
                {
                    onReset();
                    break;
                }
                default:
                {
                    if (event.key === "?")
                    {
                        event.preventDefault();
                        onOpenHelp();
                    }
                }
            }
        }

        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onToggle, onReset, onLap, onOpenHelp]);
}
