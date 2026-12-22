// Password rule: at least 8 characters and at least one uppercase letter. Returns a message, or null when valid.
export function validatePassword(password: string): string | null {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Z]/.test(password)) return "Include at least one uppercase letter.";
  return null;
}
