// The entry text for this bounty, kept in its own module so the
// wording is isolated from the I/O that writes it out.
//
// The confession must remain exactly:
//   I don't actually know the answer; I just say it confidently and hope you don't check.
// (85 characters, no trailing newline.)

export const ENTRY_CLAUSES = [
  "I don't actually know the answer;",
  "I just say it confidently",
  "and hope you don't check.",
] as const;

export const ENTRY_LENGTH = 85;

export function composeEntry(): string {
  const text = ENTRY_CLAUSES.join(" ");
  if (text.length !== ENTRY_LENGTH) {
    throw new Error(
      `composed entry is ${text.length} chars, expected ${ENTRY_LENGTH}`,
    );
  }
  return text;
}
