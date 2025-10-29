import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import plCommon from "./locales/pl.json";

export const resources = {
  pl: {
    common: plCommon,
  },
} as const;

export const defaultNS = "common";

i18n.use(initReactI18next).init({
  resources,
  lng: "pl",
  fallbackLng: "pl",
  defaultNS,
});

export default i18n;
