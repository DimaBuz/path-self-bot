export function pluralizeRu(value: number, forms: readonly [string, string, string]): string {
  const mod100 = Math.abs(value) % 100;
  const mod10 = mod100 % 10;

  if (mod100 >= 11 && mod100 <= 14) {
    return forms[2];
  }
  if (mod10 === 1) {
    return forms[0];
  }
  if (mod10 >= 2 && mod10 <= 4) {
    return forms[1];
  }

  return forms[2];
}

export function formatMinutes(minutes: number): string {
  return `${minutes} ${pluralizeRu(minutes, ["минута", "минуты", "минут"])}`;
}
