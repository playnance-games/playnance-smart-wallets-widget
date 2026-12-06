/**
 * The languages the widget is written in. Both the site kit and the wallet
 * origin import this file; it has no dependencies.
 *
 * A site picks one with `language` in `init` (default `en`). The kit passes the
 * choice to the wallet pages as `?lang=`. Anything that is not on this list,
 * such as a language this widget has no texts for, is shown in English.
 */
export declare const LANGUAGES: readonly ["en", "es", "fr", "de", "pt", "it", "ru", "zh", "ja", "ko", "hi", "tr", "ar", "he", "nl", "pl", "uk", "id", "vi", "th", "sv", "bn"];
export type Language = (typeof LANGUAGES)[number];
export declare const DEFAULT_LANGUAGE: Language;
export declare function isRightToLeft(language: Language): boolean;
/**
 * The widget language for what a site or a query string says: `fr`, `FR`,
 * `fr-CA` and `fr_CA` are all `fr`. Not a string, empty, or not supported:
 * `en`.
 */
export declare function normalizeLanguage(value: unknown): Language;
