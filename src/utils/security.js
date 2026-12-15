const CONTROL_CHARS_SINGLE = /[\u0000-\u001F\u007F]/g;
const CONTROL_CHARS_MULTILINE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const ANGLE_BRACKETS = /[<>]/g;
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

/**
 * Validates that an external URL uses HTTPS and carries no embedded credentials.
 * Returns '#' if the URL is invalid or uses an unsafe scheme.
 */
export function getSafeExternalUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '#';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '#';

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return '#';
    if (parsed.username || parsed.password) return '#';
    return parsed.toString();
  } catch {
    return '#';
  }
}

/**
 * Sanitizes single-line user inputs (name, email, subject) to prevent
 * CRLF/header injection and HTML angle-bracket injection.
 */
export function sanitizeSingleLine(value, maxLength = 120) {
  if (typeof value !== 'string') return '';
  return value
    .replace(CONTROL_CHARS_SINGLE, ' ')
    .replace(ANGLE_BRACKETS, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multiline message bodies while preserving safe line breaks.
 */
export function sanitizeMessage(value, maxLength = 1500) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/\r\n?/g, '\n')
    .replace(CONTROL_CHARS_MULTILINE, '')
    .replace(ANGLE_BRACKETS, '')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const cleaned = sanitizeSingleLine(email, 254);
  if (!cleaned || cleaned.length > 254) return false;
  return EMAIL_REGEX.test(cleaned);
}

const THEME_STORAGE_KEY = 'tufail-portfolio-theme';

export function readSafeTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function writeSafeTheme(theme) {
  const safeTheme = theme === 'light' ? 'light' : 'dark';
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, safeTheme);
  } catch {
    // Ignore storage errors under strict browser privacy modes
  }
}
