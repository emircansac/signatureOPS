export type NamedPerson = { displayName: string };

function fold(value: string): string {
  return value
    .trim()
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
}

function nameScore(templateName: string, displayName: string): number {
  const rawName = templateName.trim();
  const rawPerson = displayName.trim();
  if (!rawName || !rawPerson) return 0;

  const template = fold(rawName);
  const person = fold(rawPerson);
  if (!person) return 0;

  if (rawName === rawPerson || template === person) return 2000 + person.length;
  if (
    template.startsWith(`${person} `) ||
    template.startsWith(`${person}-`) ||
    template.startsWith(`${person}–`)
  ) {
    return 1000 + person.length;
  }
  return 0;
}

/** Saved-signature strips compile every template; bind HTML to the directory person the name refers to. */
export function pickPreviewUserForTemplate<T extends NamedPerson>(
  templateName: string,
  users: T[],
): T | undefined {
  if (users.length === 0) return undefined;
  let best: T | undefined;
  let bestScore = 0;
  for (const user of users) {
    const score = nameScore(templateName, user.displayName);
    if (score > bestScore) {
      best = user;
      bestScore = score;
    }
  }
  return best ?? users[0];
}
