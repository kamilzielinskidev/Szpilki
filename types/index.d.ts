import { defaultNS, resources } from "@/i18n/index";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: typeof defaultNS;
    resources: (typeof resources)["pl"];
  }
}
