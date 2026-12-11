import { createI18n } from "vue-i18n";
import en from "./locales/en.json";
import km from "./locales/km.json";

const supportedLocales = ["en", "km"];
const savedLocale = localStorage.getItem("locale");
const initialLocale = supportedLocales.includes(savedLocale) ? savedLocale : "en";

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: initialLocale,
  fallbackLocale: "en",
  messages: { en, km },
});

export default i18n;