import { describe, expect, test } from "vitest";

import { isShortcutPressed, parseShortcut } from "../libs/shortcuts";

function getEvent(event: Partial<KeyboardEvent>) {
  return {
    altKey: false,
    code: "",
    ctrlKey: false,
    key: "",
    metaKey: false,
    shiftKey: false,
    ...event,
  } as KeyboardEvent;
}

function isPressed(shortcut: string, event: Partial<KeyboardEvent>) {
  return isShortcutPressed(
    getEvent(event),
    parseShortcut(shortcut, "zen-mode")
  );
}

describe("isShortcutPressed", () => {
  test("matches the modifiers of the shortcut", () => {
    const event = { code: "KeyK", ctrlKey: true, key: "k" };

    expect(isPressed("Ctrl+K", event)).toBe(true);
    expect(
      isPressed("Ctrl+K", { ...event, ctrlKey: false, metaKey: true })
    ).toBe(true);
    expect(isPressed("Ctrl+K", { ...event, ctrlKey: false })).toBe(false);
  });

  test("ignores key presses with additional modifiers", () => {
    const event = { code: "KeyK", ctrlKey: true, key: "k" };

    expect(isPressed("Z", { code: "KeyZ", ctrlKey: true, key: "z" })).toBe(
      false
    );
    expect(isPressed("Z", { code: "KeyZ", metaKey: true, key: "z" })).toBe(
      false
    );
    expect(isPressed("Ctrl+K", { ...event, shiftKey: true, key: "K" })).toBe(
      false
    );
    expect(isPressed("Ctrl+K", { ...event, altKey: true })).toBe(false);
  });

  test("matches the letter of the keyboard layout", () => {
    // The `Z` key of a QWERTZ keyboard is at the position of the `Y` key of a QWERTY keyboard.
    const event = { code: "KeyY", ctrlKey: true, key: "z" };

    expect(isPressed("Ctrl+Z", event)).toBe(true);
    expect(isPressed("Ctrl+Y", event)).toBe(false);
  });

  test("matches the physical key when a modifier changes the character", () => {
    expect(isPressed("Alt+Z", { altKey: true, code: "KeyZ", key: "Ω" })).toBe(
      true
    );
    expect(isPressed("Alt+L", { altKey: true, code: "KeyL", key: "@" })).toBe(
      true
    );
    expect(
      isPressed("Alt+E", { altKey: true, code: "KeyE", key: "Dead" })
    ).toBe(true);
    expect(
      isPressed("Shift+1", { code: "Digit1", key: "!", shiftKey: true })
    ).toBe(true);
  });

  test("matches the physical key with a non-Latin keyboard layout", () => {
    expect(isPressed("Z", { code: "KeyZ", key: "я" })).toBe(true);
  });

  test("ignores punctuation typed at the position of a letter", () => {
    // The `;` key of a Dvorak keyboard is at the position of the `Z` key of a QWERTY keyboard.
    expect(isPressed("Z", { code: "KeyZ", key: ";" })).toBe(false);
  });
});
