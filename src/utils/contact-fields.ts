/**
 * What the contact form accepts. The patterns are saved with the form (admin > Forms), so the browser
 * and the server check the same. Written without repeated groups, and under 200 characters, or EmVB leaves them out.
 */
const LETTER = "A-Za-zÀ-ÿ";
const CONSONANT = "[^AEIOUYaeiouyÀ-ÿ.,'’ \\-]";

/** First and last name. Refuses "aaa", and long runs of consonants as in "asdfghjkl"; allows Ng, Ma., III. */
export const NAME =
	`^(?!.*([^Ii])\\1\\1)(?!.*${CONSONANT}{7})(?!.*(?:^|[ \\-])${CONSONANT}{4,}(?:[ \\-]|$))` +
	`[${LETTER}][${LETTER}.,'’ \\-]* [${LETTER}][${LETTER}.,'’ \\-]*$`;
export const EMAIL = "^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9._%+'\\-]*@[A-Za-z0-9][A-Za-z0-9.\\-]*\\.[A-Za-z]{2,20}$";
export const MOBILE = "^(?:\\+?63|0)?[ \\-]?9\\d{2}[ \\-]?\\d{3}[ \\-]?\\d{4}$";

/** 09661234567, or a part of it while it is typed, as +63 966 123 4567. Anything else stays as it is. */
export function formatMobile(typed: string): string {
	const digits = typed.replace(/\D/g, "").replace(/^(?:0063|63|0)/, "");
	if (!/^9\d{0,9}$/.test(digits) || /[^\d\s()+-]/.test(typed)) return typed;
	return ["+63", digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].filter(Boolean).join(" ");
}
