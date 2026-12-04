import { useState, useEffect } from 'react';
import { Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

declare global {
    interface Window {
        googleTranslateElementInit: () => void;
        google: any;
    }
}

const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧', countryCode: 'gb' },
    { code: 'sw', name: 'Kiswahili', flag: '🇹🇿', countryCode: 'tz' },
    { code: 'zh-CN', name: '中文 (Chinese)', flag: '🇨🇳', countryCode: 'cn' },
    { code: 'ar', name: 'العربية (Arabic)', flag: '🇸🇦', countryCode: 'sa' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪', countryCode: 'de' },
    { code: 'fr', name: 'Français', flag: '🇫🇷', countryCode: 'fr' },
    { code: 'es', name: 'Español', flag: '🇪🇸', countryCode: 'es' },
    { code: 'pt', name: 'Português', flag: '🇧🇷', countryCode: 'br' }
];

const LanguageChanger = ({ isScrolled, variant = 'dark' }: { isScrolled?: boolean; variant?: 'dark' | 'light' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState(languages[0]);

    useEffect(() => {
        // Define the initialization function globally
        window.googleTranslateElementInit = () => {
            if (window.google && window.google.translate) {
                new window.google.translate.TranslateElement(
                    {
                        pageLanguage: 'en',
                        includedLanguages: 'en,sw,zh-CN,ar,de,fr,es,pt',
                        autoDisplay: false,
                        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE
                    },
                    'google_translate_element'
                );
            }
        };

        // Add Google Translate Script if it doesn't exist
        if (!document.getElementById('google-translate-script')) {
            const script = document.createElement('script');
            script.id = 'google-translate-script';
            script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.async = true;
            document.body.appendChild(script);
        } else if (window.google && window.google.translate) {
            // If script is already there, try to initialize manually if needed
            window.googleTranslateElementInit();
        }

        // Attempt to read current language from cookie
        const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
        if (match && match[1]) {
            const found = languages.find((l) => l.code === match[1]);
            if (found) setCurrentLang(found);
        }
    }, []);

    const changeLanguage = (langCode: string) => {
        const lang = languages.find((l) => l.code === langCode);
        if (lang) setCurrentLang(lang);
        setIsOpen(false);

        // Set google translate cookie (domain specific)
        const domain = window.location.hostname === 'localhost' ? '' : `.${window.location.hostname}`;
        const cookieValue = `/en/${langCode}`;

        // Try multiple cookie formats
        document.cookie = `googtrans=${cookieValue}; expires=Thu, 01 Jan 2099 00:00:00 UTC; path=/;`;
        if (domain) {
            document.cookie = `googtrans=${cookieValue}; expires=Thu, 01 Jan 2099 00:00:00 UTC; path=/; domain=${domain}`;
        }

        // Attempt to find the hidden Google Translate combo box
        const gtSelect = document.querySelector('.goog-te-combo') as HTMLSelectElement;
        if (gtSelect) {
            gtSelect.value = langCode;
            gtSelect.dispatchEvent(new Event('change'));
        } else {
            // Fallback: Reload the page to let the cookie take effect
            setTimeout(() => {
                window.location.reload();
            }, 100);
        }
    };

    return (
        <div className="relative inline-block z-[9999]">
            {/* Hidden element for Google Translate to attach to */}
            <div id="google_translate_element" className="hidden"></div>

            {/* Custom Dropdown Trigger */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 px-2.5 py-1 rounded-lg font-montserrat text-xs font-semibold transition-all duration-300 ${
                    variant === 'light' 
                        ? 'text-muted-foreground hover:text-safari-green hover:bg-safari-green/5' 
                        : 'text-white hover:bg-white/10'
                }`}
            >
                <img 
                    src={`https://flagcdn.com/w40/${currentLang.countryCode}.png`} 
                    alt={`${currentLang.name} flag`}
                    className="w-4 h-3 object-cover rounded-[2px] shadow-sm border border-black/10 shrink-0"
                />
                <span className="hidden sm:inline-block">{currentLang.name}</span>
                <span className="sm:hidden text-[10px] font-black uppercase">{currentLang.code.substring(0, 2)}</span>
                <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className={`absolute top-full right-0 mt-2 w-48 sm:w-52 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border overflow-hidden z-[99999] backdrop-blur-2xl ${
                        variant === 'light'
                            ? 'bg-card/95 border-border shadow-2xl text-foreground'
                            : 'bg-[#1b321a]/95 border-white/20 shadow-2xl text-white'
                    }`}
                    >
                        <div className="max-h-64 overflow-y-auto py-1">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => changeLanguage(lang.code)}
                                    className={`w-full text-left px-4 py-2.5 flex items-center gap-3 transition-colors text-xs font-semibold ${
                                        variant === 'light'
                                            ? 'hover:bg-safari-green/10 hover:text-safari-green'
                                            : 'hover:bg-white/10 text-white'
                                    } ${currentLang.code === lang.code ? (variant === 'light' ? 'bg-safari-green/10 font-bold text-safari-green' : 'bg-white/15 font-bold') : ''}`}
                                >
                                    <img 
                                        src={`https://flagcdn.com/w40/${lang.countryCode}.png`} 
                                        alt={`${lang.name} flag`}
                                        className="w-5 h-3.5 object-cover rounded-[2px] shadow-sm border border-black/10 shrink-0"
                                    />
                                    <span className="truncate">{lang.name}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default LanguageChanger;
