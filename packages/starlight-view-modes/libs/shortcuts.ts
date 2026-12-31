const modifierKeys = ["ctrl", "shift", "alt"];

const ALPHANUMERIC_RE = /^[a-z0-9]$/;
const PRINTABLE_ASCII_RE = /^[ -~]$/;
const KEY_CODE_RE = /^(?:Key|Digit)([A-Z0-9])$/;

export function parseShortcut(shortcut: string, mode: string): Shortcut {
  const keys = shortcut.toLowerCase().split("+");

  return {
    keys: keys.filter((key) => !modifierKeys.includes(key)),
    ctrl: keys.includes("ctrl"),
    shift: keys.includes("shift"),
    alt: keys.includes("alt"),
    mode,
  };
}

export function isShortcutPressed(
  event: KeyboardEvent,
  shortcut: Shortcut
): boolean {
  return (
    Boolean(shortcut.ctrl) === (event.ctrlKey || event.metaKey) &&
    Boolean(shortcut.shift) === event.shiftKey &&
    Boolean(shortcut.alt) === event.altKey &&
    shortcut.keys.includes(getPressedKey(event))
  );
}

// `event.key` follows the keyboard layout, `event.code` is the physical key of a QWERTY keyboard.
function getPressedKey(event: KeyboardEvent): string {
  const key = event.key.toLowerCase();
  if (ALPHANUMERIC_RE.test(key)) return key;

  const codeKey = KEY_CODE_RE.exec(event.code)?.[1]?.toLowerCase();
  if (!codeKey) return key;

  // Option on macOS, Shift on digits, and non-Latin layouts type other characters.
  const isOtherCharacter =
    event.altKey ||
    event.code.startsWith("Digit") ||
    !PRINTABLE_ASCII_RE.test(key);

  return isOtherCharacter ? codeKey : key;
}

export interface Shortcut {
  keys: string[];
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  mode: string;
}
