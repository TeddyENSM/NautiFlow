/** Référence de démonstration : NF-DEMO-XXXXXX (alphabet Crockford, sans I, L, O, U). */
const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const PREFIX = "NF-DEMO-";

export function generateReference(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  // 256 est multiple de 32 : aucun biais avec le modulo.
  const code = Array.from(bytes, (b) => ALPHABET[b % 32]).join("");
  return `${PREFIX}${code}`;
}

const PATTERN = new RegExp(`^${PREFIX}[${ALPHABET}]{6}$`);

/** Vrai pour une référence générée ou pour la référence d'exemple fixe. */
export function isReference(value: string): boolean {
  const v = value.trim().toUpperCase();
  return PATTERN.test(v) || v === "NF-DEMO-EXEMPLE";
}

export function normalizeReference(value: string): string {
  return value.trim().toUpperCase();
}
