/**
 * What the kit itself writes on the site's page: the connect button, the
 * account menu, and the titles and labels of the dialog frames. Everything
 * inside the dialogs is drawn by the wallet origin, which has its own texts
 * (origin/src/i18n).
 *
 * English is the source. The other languages are machine translations.
 */
import { type Language } from "./languages.js";
export type KitTextId = "connect" | "connected" | "exportKey" | "signOut" | "walletAccount" | "connectWith" | "closeSignIn" | "confirmInWallet" | "closeConfirmation" | "closeExport";
/** The kit's text `id` in `language`. */
export declare function kitText(language: Language, id: KitTextId): string;
