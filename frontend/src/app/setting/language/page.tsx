import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const languages = [
    { code: "en", label: "English" },
    { code: "zh-Hans", label: "简体中文" },
];

export default function LanguageSettingPage() {
    const { i18n } = useTranslation();

    const handleLanguageChange = (code: string) => {
        i18n.changeLanguage(code);
        // Optionally save to local storage or backend preference
        localStorage.setItem("i18nextLng", code);
    };

    return (
        <div className="flex flex-col gap-6 p-6">
            <div>
                <h1 className="font-bold text-2xl">Language</h1>
                <p className="text-gray-500 text-sm">
                    Select your preferred language for the interface.
                </p>
            </div>

            <div className="flex flex-col gap-2">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={cn(
                            "flex items-center justify-between rounded-lg border p-4 text-left transition-colors",
                            i18n.language === lang.code
                                ? "border-black bg-gray-50"
                                : "border-gray-200 hover:bg-gray-50",
                        )}
                    >
                        <span className="font-medium">{lang.label}</span>
                        {i18n.language === lang.code && (
                            <Check className="size-5 text-black" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
