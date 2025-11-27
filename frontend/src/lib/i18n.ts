import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpBackend from "i18next-http-backend";

// Initialize i18next
i18n
    // Load translation using http -> see /public/locales (i.e. https://github.com/i18next/react-i18next/tree/master/example/react/public/locales)
    // learn more: https://github.com/i18next/i18next-http-backend
    .use(HttpBackend)
    // Detect user language
    // learn more: https://github.com/i18next/i18next-browser-languagedetector
    .use(LanguageDetector)
    // Pass the i18n instance to react-i18next.
    .use(initReactI18next)
    // Init i18next
    // for all options read: https://www.i18next.com/overview/configuration-options
    .init({
        lng: "zh-Hans",
        fallbackLng: "en",
        debug: import.meta.env.DEV,

        interpolation: {
            escapeValue: false, // not needed for react as it escapes by default
        },

        backend: {
            // Load translations from the backend API
            // Adjust the path if your backend serves translations differently
            // For now, we will assume we can fetch them or use local files in public/locales
            // Since the backend has locales in python/configs/locales, we might need to expose them via API
            // Or for simplicity in this step, we can use local files in frontend/public/locales if we copy them.
            // Let's try to use the backend API path if it exists, or default to public/locales
            loadPath: "/locales/{{lng}}/{{ns}}.json",
        },

        // Supported languages
        supportedLngs: ["en", "zh-Hans", "zh-Hant", "ja"],

        // React specific options
        react: {
            useSuspense: true,
        },
    });

export default i18n;
