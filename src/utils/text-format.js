export function toSentenceCase(value, locale) {
    const text = String(value ?? "").trim();
    if (!text) return text;

    const lowercase = text.toLocaleLowerCase(locale);
    return lowercase.charAt(0).toLocaleUpperCase(locale) + lowercase.slice(1);
}
