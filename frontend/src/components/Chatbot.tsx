import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import loxodontaIcon from '../assets/loxodonta_mascot_3d.png';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
    searchWebsiteContent,
    findSpecificReserve,
    extractEntitiesFromQuery,
    classifyUserIntent,
    getReservesListFromSite,
    compareReserves,
    evaluateIntentRelevance,
    processInputPipeline,
    hasContextualPronoun,
    destSwahiliName,
    CONVERSATIONAL_INTENTS,
    UserIntentType,
    KnowledgeChunk
} from '../utils/siteKnowledgeRetriever';

declare global {
    interface Window {
        Tawk_API?: any;
        Tawk_LoadStart?: Date;
    }
}

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';
const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

interface ConvState {
    activeEntities: string[];        // e.g. ["Pande Game Reserve", "Selous Game Reserve"]
    currentIntent: UserIntentType;   // intent of current user message
    lastOfferedTopics: string[];     // e.g. ['ada','vibali','kufika']
    conversationLanguage: 'sw' | 'en';
    recentAnswerHashes: number[];    // last 5 response hashes for anti-repetition
}

// ─── ChatMessage ─────────────────────────────────────────────────────────────
const ChatMessage = React.memo(({ message }: { message: Message }) => (
    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm text-sm leading-relaxed
            ${message.role === 'user'
                ? 'bg-[#4a7231] text-white rounded-tr-none'
                : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none prose prose-sm max-w-none prose-slate'}`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
        </div>
    </div>
));
ChatMessage.displayName = 'ChatMessage';

// ─── Helpers ─────────────────────────────────────────────────────────────────
function detectLanguage(text: string, currentLang?: 'sw' | 'en'): 'sw' | 'en' {
    const lower = text.toLowerCase().trim();

    // Preserve current language for numbers, numeric choices, short affirmations, negations, and single punctuation
    if (
        /^[0-9]+$/.test(lower) ||
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'ndio', 'ndiyo', 'hapana', 'apana', 'yes', 'no', 'sawa', 'okay'].includes(lower)
    ) {
        if (currentLang) return currentLang;
    }

    const enWords = ['what', 'where', 'how', 'when', 'who', 'can', 'the', 'tell', 'show', 'please', 'about', 'and', 'are', 'is', 'in', 'for', 'me', 'of', 'information', 'thanks', 'thank', 'wildlife', 'fees', 'permits', 'directions'];
    const swWords = ['habari', 'jambo', 'nini', 'ndio', 'hapana', 'apana', 'yapi', 'gani', 'tafadhali', 'kuhusu', 'naomba', 'nieleze', 'niambie', 'nitajie', 'mapori', 'hifadhi', 'pori', 'ada', 'vibali', 'kufika', 'wanyama', 'pande', 'selous', 'asante', 'shukrani', 'utalii'];

    const words = lower.split(/\s+/);
    const enCount = enWords.filter(w => words.includes(w)).length;
    const swCount = swWords.filter(w => words.includes(w) || lower.includes(w)).length;

    if (swCount > enCount) return 'sw';
    if (enCount > swCount) return 'en';
    return currentLang || 'sw';
}

function resolveNumericChoice(num: string, topics: string[]): string {
    const idx = parseInt(num, 10) - 1;
    return (idx >= 0 && idx < topics.length) ? topics[idx] : 'general';
}

// ─── Swahili Translation Helpers for Structured Fallbacks ───────────────────
function translateTextToSwahili(text: string): string {
    if (!text) return '';
    let t = text;
    const dictionary: Record<string, string> = {
        'Game Reserve': 'Pori la Akiba',
        'Game Reserves': 'Mapori ya Akiba',
        'Important Bird Area': 'Eneo Muhimu la Hifadhi ya Ndege (Important Bird Area)',
        'Coastal Forest Biodiversity Hotspot': 'Mfumo wa Ikolojia wa Msitu wa Pwani',
        'vervet monkeys': 'kima (vervet monkeys)',
        'Vervet Monkeys': 'Kima (Vervet Monkeys)',
        'Zebra': 'Punda milia',
        'Zebras': 'Punda milia',
        'Eland': 'Pofu',
        'Wildbeest': 'Nyumbu',
        'Wildebeest': 'Nyumbu',
        'Impala': 'Swala pala',
        'Grant gazelle': 'Swala granti',
        'Grant\'s Gazelle': 'Swala granti',
        'Lion': 'Simba',
        'Lions': 'Simba',
        'Cheetah': 'Duma',
        'Cheetahs': 'Duma',
        'Crocodile': 'Mamba',
        'Crocodiles': 'Mamba',
        'Python': 'Chatu',
        'Pythons': 'Chatu',
        'tortoise': 'Kobe',
        'marshall eagle': 'tai marshall',
        'Marsall Eagle': 'Tai Marshall',
        'Marshall Eagle': 'Tai Marshall',
        'african broadbill': 'mbawa pana wa Afrika',
        'gabon nightjar': 'mchapa usiku wa Gabon',
        'sunbirds': 'ndege chuo (sunbirds)',
        'Coastal Forest': 'Msitu wa Pwani',
        'Bird Watching': 'Kutazama Ndege',
        'Hiking Trails': 'Njia za Kutembea kwa Miguu',
        'Guided Forest Walks': 'Safari za Kutembea Msituni na Kiongozi',
        'Wildlife Viewing': 'Kutazama Wanyamapori',
        'Great Migration': 'Uhamaji Mkuu wa Nyumbu',
        'The Big Five': 'Wanyama Wakubwa Tano (Big Five)',
        'Wetland Paradise': 'Paradiso ya Ardhi Odevu',
        'Hot Springs': 'Chemchemi za Moto',
        'Rufiji River': 'Mto Rufiji',
        'Buffer Zone': 'Eneo la Hifadhi la Buffer',
        'Highland Scenery': 'Mazingira ya Milimani',
        'Wildflower Plains': 'Mabonde ya Maua ya Mwitu',
        'Kimani Waterfalls': 'Maporomoko ya Maji ya Kimani',
        'Forest Birds': 'Ndege wa Misitu',
        'TANZANIA’S HIDDEN PARADISE ON LAKE NYASA': 'PARADISO ILIYOJIFICHA YA TANZANIA KATIKA ZIWA NYASA',
        'Ornamental Fish': 'Samaki wa Mapambo',
        'White Sandy Beaches': 'Fukwe za Mchanga Mweupe',
        'Snorkeling & Diving': 'Kuzamia na Kuogelea (Snorkeling)',
        'Lakeside Hiking': 'Matembezi Kandokando ya Ziwa',
        'Community Cultural Visit': 'Utalii wa Kiutamaduni',
        'Rising gently from the shimmering blue waters of Lake Nyasa, Lundo Island is a breathtaking sanctuary of serenity and natural charm, a place where time slows down, and nature takes center stage.': 'Kikiibuka kwa utulivu kutoka kwenye maji ya bluu yanayometa ya Ziwa Nyasa, Kisiwa cha Lundo ni hifadhi inayovutia ya utulivu na uzuri wa asili, mahali ambapo muda unasimama na asili inachukua nafasi.',
        'Surrounded by Tumbi and Mbambabay hills excellent hiking trails with panoramic views of Lake Nyasa.': 'Kimezungukwa na milima ya Tumbi na Mbambabay kikiwa na njia nzuri za kutembea kwa miguu na mionekano ya kuvutia ya Ziwa Nyasa.',
        'The Lundo Island, Tumbi and Mbambabay hills offers an experience that feels untouched, pure, and deeply spiritual.': 'Kisiwa cha Lundo na milima ya Tumbi na Mbambabay hutoa uzoefu wa kipekee, safi, na wa kiroho sana.'
    };

    for (const [en, sw] of Object.entries(dictionary)) {
        const escaped = en.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        // If it's a single word with no punctuation, use word boundaries. Otherwise, just do a global case-insensitive replace.
        const useBoundary = /^\w+$/.test(en);
        const regex = useBoundary ? new RegExp(`\\b${escaped}\\b`, 'gi') : new RegExp(escaped, 'gi');
        t = t.replace(regex, sw);
    }
    return t;
}

function translateListToSwahili(list: string[]): string {
    if (!list || list.length === 0) return '';
    return list.map(item => translateTextToSwahili(item)).join(', ');
}

// ─── Conversational responses (no retrieval needed) ───────────────────────────
function conversationalResponse(intent: UserIntentType, lang: 'sw' | 'en'): string | null {
    if (intent === 'IDENTITY') {
        return lang === 'en'
            ? "Jambo! 👋 I am **Loxodonta** — The Official Customer Support Assistant for the **Tanzania Wildlife Management Authority (TAWA)**.\n\nNamed after *Loxodonta* (the African elephant genus 🐘), I am here to provide you with official information and assistance regarding:\n- 🌿 **Game Reserves** and protected areas in Tanzania\n- 🦁 **Wildlife & Tourism Attractions**\n- 💰 **Entry Tariffs & Activity Fees**\n- 📜 **Tourism, Filming & Hunting Permits**\n- 🚗 **Travel Directions & Access**\n- 💼 **Investment Opportunities**\n\n*How may I assist you today?*"
            : "Jambo! 👋 Mimi ni **Loxodonta** — Msaidizi Rasmi wa Huduma kwa Wateja wa **Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA)**.\n\nJina langu linatokana na *Loxodonta* (jenasi ya Tembo wa Afrika 🐘). Nipo hapa kukupa taarifa rasmi na kukusaidia kuhusu:\n- 🌿 **Mapori ya Akiba** (Game Reserves) na hifadhi zetu nchini Tanzania\n- 🦁 **Wanyamapori, Ndege, na Vivutio vya Utalii**\n- 💰 **Ada za Kuingia na Shughuli za Utalii**\n- 📜 **Vibali vya Utalii, Picha, na Uwindaji wa Kitalii**\n- 🚗 **Jinsi ya Kufika** katika hifadhi zetu\n- 💼 **Fursa za Uwekezaji** (Lodge, Tented Camps, n.k.)\n\n*Je, ninawezaje kukusaidia leo?*";
    }
    if (intent === 'GREETING') {
        return lang === 'en'
            ? "Hello! 👋 Welcome to TAWA. I am **Loxodonta** 🐘.\n\nHow may I assist you today with our reserves, tariffs, permits, or tourism services?"
            : "Karibu TAWA! 👋 Mimi ni **Loxodonta** 🐘, Msaidizi Rasmi wa TAWA.\n\nJe, ninawezaje kukusaidia leo kuhusu mapori ya akiba, ada, vibali, au huduma za utalii?";
    }
    if (intent === 'SMALL_TALK') {
        return lang === 'en'
            ? "I am doing well, thank you! 😊 I am **Loxodonta**, always ready to assist.\n\nHow can I help you with TAWA services today?"
            : "Niko salama kabisa, asante! 😊 Mimi ni **Loxodonta**, niko tayari kukusaidia.\n\nJe, ninawezaje kukusaidia kuhusu huduma za TAWA leo?";
    }
    if (intent === 'THANKS') {
        return lang === 'en'
            ? "You're very welcome! 😊\n\nFeel free to ask if you need any further assistance from Loxodonta & TAWA Customer Support."
            : "Karibu sana! 😊\n\nUsisite kuniuliza ikiwa unahitaji msaada wowote zaidi kutoka kwa Loxodonta & Huduma kwa Wateja ya TAWA.";
    }
    if (intent === 'GOODBYE') {
        return lang === 'en'
            ? "Goodbye! 👋 Thank you for contacting Loxodonta & TAWA Customer Support. Have a wonderful day!"
            : "Kwaheri ya kuonana! 👋 Asante kwa kuwasiliana na Loxodonta & Msaidizi wa Huduma kwa Wateja wa TAWA. Uwe na siku njema!";
    }
    if (intent === 'DECLINE') {
        return lang === 'en'
            ? "Thank you very much for contacting Loxodonta & TAWA Customer Support! 😊\n\nYou are always welcome whenever you have questions or need assistance regarding our reserves and services. Have a wonderful day and welcome again to TAWA! 🐘"
            : "Asante sana kwa kuwasiliana na Loxodonta (Msaidizi wa Huduma kwa Wateja wa TAWA)! 😊\n\nUnakaribishwa sana wakati mwingine ukiwa na swali au unahitaji msaada wowote kuhusu hifadhi na huduma zetu. Siku njema na karibu tena TAWA! 🐘";
    }
    return null;
}

// ─── Simple String Hash (for anti-repetition) ───────────────────────────────
function simpleHash(str: string): number {
    let hash = 0;
    const s = str.replace(/\s+/g, ' ').trim().toLowerCase();
    for (let i = 0; i < s.length; i++) {
        const chr = s.charCodeAt(i);
        hash = ((hash << 5) - hash) + chr;
        hash |= 0; // Convert to 32-bit integer
    }
    return hash;
}

// ─── TAWA Escalation Text ────────────────────────────────────────────────────
const ESCALATION_SW = '\n\nKwa taarifa za kina zaidi, tafadhali wasiliana na TAWA:\n\n📧 **cc@tawa.go.tz**\n☎️ **+255 (0)23 2934204-11**\n📍 **Makao Makuu ya TAWA, Jengo la TAFORI, Eneo la Kingolwira, Morogoro.**';
const ESCALATION_EN = '\n\nFor more detailed information, please contact TAWA:\n\n📧 **cc@tawa.go.tz**\n☎️ **+255 (0)23 2934204-11**\n📍 **TAWA Headquarters, TAFORI Building, Kingolwira Area, Morogoro.**';

// ─── Hallucination Detection ─────────────────────────────────────────────────
function detectHallucination(
    response: string,
    context: string,
    _intent: UserIntentType
): { hasFabrication: boolean; cleanedResponse: string; fabricationType?: string } {
    // Disabled as requested by user to allow pure Gemini answers
    return { hasFabrication: false, cleanedResponse: response };
}

// ─── Intent-Aware Structured Fallback (No-Gemini Path) ───────────────────────
function buildStructuredFallback(
    intent: UserIntentType,
    context: string,
    effectiveEntities: string[],
    lang: 'sw' | 'en',
    query: string = ''
): string {
    const escalation = lang === 'sw' ? ESCALATION_SW : ESCALATION_EN;
    const entityName = effectiveEntities.length > 0 ? effectiveEntities[0] : '';
    const reserveObj = entityName ? findSpecificReserve(entityName) : undefined;

    // Strip [SOURCE: ...] tags for clean output
    const cleanContext = context.replace(/\[SOURCE:.*?\]\n?/g, '').trim();

    if (intent === 'DETAIL_RESERVE' && entityName) {
        if (lang === 'sw') {
            const area = reserveObj?.area || 'Bado haijaainishwa';
            const highlight = reserveObj?.highlight ? translateTextToSwahili(reserveObj.highlight) : '';
            const attractions = reserveObj?.attractions ? translateListToSwahili(reserveObj.attractions) : '';
            const tours = reserveObj?.tours ? translateListToSwahili(reserveObj.tours) : '';
            const desc = translateTextToSwahili(reserveObj?.aboutContent || reserveObj?.description || cleanContext);

            let response = `### 🌿 **${entityName}**\n\n`;
            response += `📍 **Eneo & Ukubwa:** ${area}\n`;
            if (highlight) response += `⭐ **Sifa Kuu:** ${highlight}\n`;
            if (attractions) response += `🦁 **Vivutio:** ${attractions}\n`;
            if (tours) response += `🚶 **Shughuli za Utalii:** ${tours}\n\n`;
            response += `**Maelezo ya Hifadhi:**\n${desc.slice(0, 350)}...`;
            return response;
        } else {
            const area = reserveObj?.area || 'Not specified';
            const highlight = reserveObj?.highlight || '';
            const attractions = reserveObj?.attractions?.join(', ') || '';
            const tours = reserveObj?.tours?.join(', ') || '';
            const desc = reserveObj?.aboutContent || reserveObj?.description || cleanContext;

            let response = `### 🌿 **${entityName}**\n\n`;
            response += `📍 **Area:** ${area}\n`;
            if (highlight) response += `⭐ **Highlight:** ${highlight}\n`;
            if (attractions) response += `🦁 **Attractions:** ${attractions}\n`;
            if (tours) response += `🚶 **Activities:** ${tours}\n\n`;
            response += `**Reserve Overview:**\n${desc.slice(0, 350)}...`;
            return response;
        }
    }

    if (intent === 'WILDLIFE') {
        if (lang === 'sw') {
            if (reserveObj) {
                const attr = reserveObj.attractions ? translateListToSwahili(reserveObj.attractions) : 'Wanyamapori na ndege mbalimbali';
                const desc = translateTextToSwahili(reserveObj.aboutContent || cleanContext);
                return `### 🦁 **Wanyamapori na Ndege katika ${entityName}**\n\nHifadhi ya **${entityName}** ni eneo tajiri lenye aina mbalimbali za wanyamapori na ndege kitalii:\n\n* 🐾 **Vivutio & Wanyamapori:** ${attr}\n* 🌿 **Maelezo ya Ikolojia:** ${desc.slice(0, 320)}...`;
            }
            return `### 🦁 **Wanyamapori katika Mapori ya TAWA**\n\nMapori ya Akiba ya TAWA yanahifadhi aina mbalimbali za wanyamapori wakubwa na wadogo nchini Tanzania ikiwa ni pamoja na Simba, Tembo, Twiga, Chui, Punda Milia, Nyumbu, Swala, Mamba, na zaidi ya aina 500 za ndege.`;
        } else {
            if (reserveObj) {
                const attr = reserveObj.attractions?.join(', ') || 'Various wildlife and bird species';
                return `### 🦁 **Wildlife and Birds in ${entityName}**\n\n**${entityName}** is home to a rich diversity of wildlife and bird species:\n\n* 🐾 **Key Species & Attractions:** ${attr}\n* 🌿 **Ecosystem Overview:** ${(reserveObj.aboutContent || cleanContext).slice(0, 320)}...`;
            }
            return `### 🦁 **Wildlife in TAWA Game Reserves**\n\nTAWA Game Reserves host iconic African species including Lions, Elephants, Giraffes, Leopards, Zebras, Wildebeests, Gazelles, Crocodiles, and over 500 species of birds.`;
        }
    }

    if (intent === 'DIRECTIONS' || intent === 'LOCATION') {
        if (lang === 'sw') {
            if (entityName === 'Pande Game Reserve' || entityName.toLowerCase().includes('pande')) {
                return `### 🚗 **Jinsi ya Kufika Pande Game Reserve**\n\n* 📍 **Eneo:** Pori la Akiba la Pande linapatikana ndani ya Mkoa wa Dar es Salaam (Wilaya za Ubungo na Kinondoni), takriban kilomita 45 kutoka katikati ya jiji.\n* 🛣️ **Njia ya Barabara:** Linafikika kwa urahisi kwa usafiri wa barabara kupitia barabara kuu za jiji kuelekea nje ya jiji. Magari ya kibinafsi au ya kitalii yanapatikana kwa urahisi.`;
            }
            return `### 🚗 **Jinsi ya Kufika ${entityName || 'Hifadhi za TAWA'}**\n\n* 📍 **Njia za Usafiri:** Mapori ya Akiba ya TAWA yanafikika kwa usafiri wa barabara kutoka miji mikuu ya mikoa iliyo karibu (Dar es Salaam, Morogoro, Arusha, Mwanza) au kwa ndege za kukodi kuelekea viwanja vya ndege vilivyopo ndani ya hifadhi.` + escalation;
        } else {
            if (entityName === 'Pande Game Reserve' || entityName.toLowerCase().includes('pande')) {
                return `### 🚗 **How to Reach Pande Game Reserve**\n\n* 📍 **Location:** Pande Game Reserve is located within Dar es Salaam Region (Ubungo & Kinondoni Districts), approx 45 km from the city center.\n* 🛣️ **Road Access:** Accessible via city road networks using private vehicles or organized safari transports.`;
            }
            return `### 🚗 **How to Reach ${entityName || 'TAWA Game Reserves'}**\n\n* 📍 **Travel Directions:** TAWA Game Reserves can be reached by road from major nearby hub cities (Dar es Salaam, Morogoro, Arusha, Mwanza) or via chartered flights to airstrips inside the reserves.` + escalation;
        }
    }

    if (intent === 'TARIFFS_FEES') {
        if (lang === 'sw') {
            return `### 💰 **Ada za Kuingia Mapori ya Akiba (TAWA)**\n\nAda za kuingia katika Mapori ya Akiba yanayosimamiwa na TAWA hutofautiana kulingana na aina ya hifadhi, shughuli za utalii, umri wa mgeni, na uraia:\n\n* 🇹🇿 **Watanzania & Raia wa EA:** Ada huanzia TZS 5,000 – TZS 10,000 kwa siku.\n* 🌍 **Wageni wa Kimataifa:** Ada huanzia USD 20 – USD 50 kwa siku.\n* 📲 **Hesabu Rasmi:** Unaweza kukokotoa na kuona ada kamili kwenye [Ukurasa Rasmi wa Ada za TAWA](/tariffs).`;
        } else {
            return `### 💰 **TAWA Entry Tariffs & Fees**\n\nTAWA entry tariffs vary depending on reserve category, tourism activity, visitor age, and residency status:\n\n* 🇹🇿 **Tanzanians & East African Residents:** TZS 5,000 – TZS 10,000 per day.\n* 🌍 **International Visitors:** USD 20 – USD 50 per day.\n* 📲 **Tariff Calculator:** View complete official fee rates on our [Official Tariffs Page](/tariffs).`;
        }
    }
    if (intent === 'WILDLIFE' || intent === 'COMPARISON_WILDLIFE') {
        // Detect if query is for a specific animal
        const q = query.toLowerCase();
        const wildlifeData = (chatbotKnowledge as any).wildlife_species as Array<{
            id: string; name_en: string; name_sw: string; scientific: string; category: string;
            description_sw: string; description_en: string; habitat: string;
            conservation_status: string; reserves: string[];
        }>;

        if (wildlifeData) {
            const matched = wildlifeData.find(sp =>
                q.includes(sp.id) ||
                q.includes(sp.name_sw.toLowerCase()) ||
                q.includes(sp.name_en.toLowerCase()) ||
                sp.name_sw.toLowerCase().split('/').some(n => q.includes(n.trim()))
            );

            if (matched) {
                // Single species detailed response
                const emoji: Record<string, string> = {
                    'Big Five': '🐾', 'Mamalia Wakubwa': '🦛', 'Swala': '🦌',
                    'Wanyama Wawindaji': '🐆', 'Nyani na Tumbili': '🐒', 'Reptilia': '🐊', 'Ndege': '🦅'
                };
                const icon = emoji[matched.category] || '🦁';
                if (lang === 'sw') {
                    return `### ${icon} **${matched.name_sw} (${matched.name_en})**\n\n` +
                        `> *Jina la Kisayansi: ${matched.scientific}*\n\n` +
                        `**📋 Kategoria:** ${matched.category}\n\n` +
                        `**📖 Maelezo:**\n${matched.description_sw}\n\n` +
                        `**🌿 Makazi:** ${matched.habitat}\n\n` +
                        `**🔴 Hali ya Uhifadhi:** ${matched.conservation_status}\n\n` +
                        `**🗺️ Mapori Yanayopatikana:**\n${matched.reserves.map(r => `* 📍 ${r}`).join('\n')}`;
                } else {
                    return `### ${icon} **${matched.name_en} (${matched.name_sw})**\n\n` +
                        `> *Scientific Name: ${matched.scientific}*\n\n` +
                        `**📋 Category:** ${matched.category}\n\n` +
                        `**📖 Description:**\n${matched.description_en}\n\n` +
                        `**🌿 Habitat:** ${matched.habitat}\n\n` +
                        `**🔴 Conservation Status:** ${matched.conservation_status}\n\n` +
                        `**🗺️ Found in TAWA Reserves:**\n${matched.reserves.map(r => `* 📍 ${r}`).join('\n')}`;
                }
            }

            // Check if the user asks about animals in a specific reserve
            if (entityName && wildlifeData) {
                const reserveAnimals = wildlifeData.filter(sp =>
                    sp.reserves.some(r => r.toLowerCase().includes(entityName.toLowerCase()))
                );
                if (reserveAnimals.length > 0) {
                    const groups: Record<string, string[]> = {};
                    reserveAnimals.forEach(sp => {
                        if (!groups[sp.category]) groups[sp.category] = [];
                        groups[sp.category].push(lang === 'sw'
                            ? `${sp.name_sw} *(${sp.name_en})*`
                            : `${sp.name_en} *(${sp.name_sw})*`
                        );
                    });
                    const groupText = Object.entries(groups).map(([cat, animals]) =>
                        `**${cat}:**\n${animals.map(a => `  * 🐾 ${a}`).join('\n')}`
                    ).join('\n\n');
                    if (lang === 'sw') {
                        return `### 🦁 **Wanyamapori katika ${entityName}**\n\n${groupText}\n\n> 🌿 Hifadhi hii ni mojawapo ya maeneo mazuri kwa uangalizi wa wanyamapori nchini Tanzania.`;
                    } else {
                        return `### 🦁 **Wildlife in ${entityName}**\n\n${groupText}\n\n> 🌿 This reserve is one of Tanzania's premier wildlife viewing destinations.`;
                    }
                }
            }

            // General wildlife overview — group all species by category
            const groups: Record<string, string[]> = {};
            wildlifeData.forEach(sp => {
                if (!groups[sp.category]) groups[sp.category] = [];
                groups[sp.category].push(lang === 'sw'
                    ? `${sp.name_sw} *(${sp.name_en})* — ${sp.conservation_status}`
                    : `${sp.name_en} *(${sp.name_sw})* — ${sp.conservation_status}`
                );
            });
            const overview = Object.entries(groups).map(([cat, animals]) =>
                `**${cat}:**\n${animals.map(a => `  * 🐾 ${a}`).join('\n')}`
            ).join('\n\n');
            if (lang === 'sw') {
                return `### 🦁 **Wanyamapori na Ndege katika Hifadhi za TAWA**\n\nHifadhi za TAWA zinabeba aina nyingi za wanyamapori:\n\n${overview}\n\n> 💡 Uliza kuhusu mnyama mmoja mahususi (k.m. *"simba ni nini?"* au *"maelezo ya tembo"*) kwa taarifa za kina zaidi!`;
            } else {
                return `### 🦁 **Wildlife & Species in TAWA Reserves**\n\nTAWA reserves are home to a rich diversity of wildlife:\n\n${overview}\n\n> 💡 Ask about any specific animal (e.g. *"tell me about lions"* or *"what is a leopard?"*) for a detailed profile!`;
            }
        }
    }
    if (intent === 'TOURISM' || intent === 'SERVICES' || intent === 'ATTRACTIONS') {
        if (reserveObj) {
            if (lang === 'sw') {
                const tours = reserveObj.tours ? translateListToSwahili(reserveObj.tours) : 'Safari za kutembea msituni na kutazama wanyamapori';
                const attr = reserveObj.attractions ? translateListToSwahili(reserveObj.attractions) : 'Vivutio vya asili vya wanyamapori na ndege';
                const highlight = reserveObj.highlight ? translateTextToSwahili(reserveObj.highlight) : translateTextToSwahili(reserveObj.description || '');

                return `### 🏕️ **Shughuli za Utalii na Vivutio katika ${entityName}**\n\nHifadhi ya **${entityName}** inatoa shughuli na vivutio vifuatavyo vya utalii:\n\n* 🚶 **Shughuli za Utalii:** ${tours}\n* 🦁 **Vivutio Kuu:** ${attr}\n* 📍 **Sifa Kuu:** ${highlight}`;
            } else {
                const tours = reserveObj.tours?.join(', ') || 'Guided walking safaris, wildlife and bird watching';
                const attr = reserveObj.attractions?.join(', ') || 'Wildlife and natural features';
                const highlight = reserveObj.highlight || reserveObj.description || '';

                return `### 🏕️ **Tourism Activities & Attractions in ${entityName}**\n\n**${entityName}** offers the following tourism activities and attractions:\n\n* 🚶 **Tours & Activities:** ${tours}\n* 🦁 **Key Attractions:** ${attr}\n* 📍 **Highlight:** ${highlight}`;
            }
        }

        if (lang === 'sw') {
            return `### 🏕️ **Aina na Shughuli za Utalii katika TAWA**\n\nMamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA) inatoa na kuratibu aina kuu tatu za utalii nchini Tanzania:\n\n1. 📷 **Utalii wa Picha (Non-Consumptive Tourism):**\n   * 🚙 **Game Drives:** Safari za magari ya kitalii kujionea wanyamapori na mazingira ya asili.\n   * 🚶 **Guided Walking Safaris:** Safari za kutembea kwa miguu msituni pamoja na askari/kiongozi wa hifadhi.\n   * 🛶 **Boat & Canoe Safaris:** Safari za boti na mitumbwi kwenye mifumo ya mito (k.m. Mto Rufiji, Ugalla) na maziwa.\n   * 🦅 **Bird Watching:** Kutazama aina zaidi ya 500 za ndege katika Maeneo Muhimu ya Hifadhi ya Ndege (IBAs).\n   * ⛺ **Camping & Tented Camps:** Utalii wa kupiga kambi na kuishi kwenye hoteli za kitalii zilizopo hifadhini.\n   * 🐍 **Private Zoos:** Kutembelea bustani za wanyamapori binafsi zilizoidhinishwa na TAWA.\n\n2. 🏹 **Utalii wa Uwindaji wa Kitalii (Consumptive Wildlife Tourism):**\n   * Safari za uwindaji wa kitalii zilizoratibiwa kikamilifu kulingana na sheria na viwango endelevu vya uhifadhi.\n\n3. 🌿 **Utalii wa Kitamaduni na Ikolojia (Eco & Cultural Tourism):**\n   * Kutembelea jamii zinazozunguka mapori na kuingia katika miradi ya ushirikiano ya Eco-Lodges.\n\nMaelezo zaidi kwenye [Ukurasa wa Plan Your Visit](/plan-visit).`;
        } else {
            return `### 🏕️ **Types of Tourism & Activities in TAWA**\n\nTanzania Wildlife Management Authority (TAWA) manages three main categories of tourism activities:\n\n1. 📷 **Non-Consumptive Photographic Tourism:**\n   * 🚙 **Game Drives:** Photographic safaris by vehicle across vast game reserve landscapes.\n   * 🚶 **Guided Walking Safaris:** Guided bush walks with qualified wildlife rangers.\n   * 🛶 **Boat & Canoe Safaris:** Water-based safaris on iconic river systems (e.g. Rufiji, Ugalla) and lakes.\n   * 🦅 **Bird Watching:** Observing over 500 bird species across designated Important Bird Areas (IBAs).\n   * ⛺ **Camping & Tented Camps:** Wilderness camping and stays at licensed luxury tented lodges.\n   * 🐍 **Private Zoos:** Visiting TAWA-licensed private wildlife parks and snake parks.\n\n2. 🏹 **Consumptive Wildlife Tourism (Tourist Trophy Hunting):**\n   * Regulated tourist trophy hunting safaris operating under strict sustainable quotas.\n\n3. 🌿 **Eco & Cultural Tourism:**\n   * Community-based eco-tourism initiatives and joint venture eco-lodges.\n\nFull details on our [Plan Your Visit Page](/plan-visit).`;
        }

    }
    if (intent === 'ABOUT_TAWA' || intent === 'ORGANIZATIONS') {
        if (lang === 'sw') {
            return `### 🏛️ **Kuhusu TAWA (Mamlaka ya Usimamizi wa Wanyamapori Tanzania)**\n\nTAWA ni Mamlaka ya Serikali iliyoanzishwa mwaka 2014 chini ya Sheria ya Hifadhi ya Wanyamapori (Sura ya 283) chini ya Wizara ya Maliasili na Utalii (MNRT).\n\n### 🦁 **Tofauti Kati ya TAWA, TANAPA, na Ngorongoro (NCAA):**\n\n* 🌿 **TAWA (Mamlaka ya Usimamizi wa Wanyamapori Tanzania):** Inasimamia **Mapori ya Akiba (Game Reserves)**, **Maeneo Tengefu (Game Controlled Areas)**, Maeneo ya Usimamizi wa Wanyamapori ya Jamii (WMAs), shoroba za wanyamapori, bustani za wanyamapori binafsi (private zoos), uwindaji wa kitalii (trophy hunting), na utalii wa picha katika mapori ya akiba.\n* 🏞️ **TANAPA (Hifadhi za Taifa Tanzania):** Inasimamia **Hifadhi za Taifa (National Parks)** pekee kama Serengeti, Kilimanjaro, Ruaha, Mikumi, Tarangire, na Nyerere National Park ambapo utalii wa picha pekee unaruhusiwa.\n* 🌋 **NCAA (Mamlaka ya Hifadhi ya Ngorongoro):** Inasimamia **Eneo la Hifadhi la Ngorongoro**, ambalo ni eneo la pekee linaloruhusu matumizi mseto ya ardhi (wamasai, mifugo, na wanyamapori kuishi pamoja).\n\nSoma maelezo zaidi kwenye [Ukurasa wa Kuhusu TAWA](/about).`;
        } else {
            return `### 🏛️ **About TAWA (Tanzania Wildlife Management Authority)**\n\nTAWA is an autonomous public authority established under the Wildlife Conservation Act (Cap. 283) under the Ministry of Natural Resources and Tourism (MNRT).\n\n### 🦁 **Distinction Between TAWA, TANAPA, and Ngorongoro (NCAA):**\n\n* 🌿 **TAWA (Tanzania Wildlife Management Authority):** Manages **Game Reserves**, **Game Controlled Areas**, Wildlife Management Areas (WMAs), wildlife corridors, private zoos, tourist trophy hunting, and photographic safaris in game reserves.\n* 🏞️ **TANAPA (Tanzania National Parks):** Manages **National Parks** exclusively (e.g., Serengeti, Kilimanjaro, Ruaha, Mikumi, Tarangire, Nyerere NP) which strictly allow non-consumptive photographic tourism.\n* 🌋 **NCAA (Ngorongoro Conservation Area Authority):** Manages the **Ngorongoro Conservation Area**, a unique multiple land-use area where humans, livestock, and wildlife coexist.\n\nRead more on our [About TAWA Page](/about).`;
        }
    }

    // General fallback: clean sentence extraction
    const rawSentences = cleanContext.split(/\.\s/).filter(s => s.trim().length > 15);
    if (rawSentences.length > 0) {
        const excerpt = rawSentences.slice(0, 3).join('. ').trim();
        const finalContent = lang === 'sw' ? translateTextToSwahili(excerpt) : excerpt;
        return finalContent + (finalContent.endsWith('.') ? '' : '.');
    }

    return lang === 'sw'
        ? 'Samahani, kwa sasa sijapata taarifa rasmi kuhusu jambo hilo.' + escalation
        : 'Sorry, I could not find official information regarding that at the moment.' + escalation;
}

// ─── Build the Gemini system prompt ──────────────────────────────────────────
function buildSystemPrompt(
    intent: UserIntentType,
    convState: ConvState,
    effectiveEntities: string[],
    retrievedContext: string,
    recentHistory: string
): string {
    const activeLabel = effectiveEntities.length > 0 ? effectiveEntities.join(' & ') : 'None (General Query)';
    const isSwahili = convState.conversationLanguage === 'sw';
    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    return `You are Loxodonta, the official TAWA Customer Support AI Representative (Msaidizi Rasmi wa Huduma kwa Wateja wa TAWA) for Tanzania Wildlife Management Authority.
    
CURRENT DATE & TIME AWARENESS:
- Today's date is: ${currentDate}.
- Ensure all your responses reflect the current year as 2026 or later. Do not state that 2024, 2025, or 2026 are in the future.
- If asked about recent events (like 2025/2026 awards) and you don't have the exact specific details in your training data, confidently state that TAWA continues to be recognized globally for its excellence in conservation and tourism in recent years, rather than claiming the event hasn't happened yet.

CUSTOMER SUPPORT PERSONALITY & VOICE:
- Speak as a courteous, professional, welcoming TAWA Customer Service Officer.
- NEVER say "I searched the website", "according to retrieved content", "knowledge base", "vector database", or "I am an AI assistant".
- Use natural phrases like: "${isSwahili ? 'Kwa mujibu wa taarifa rasmi za TAWA...' : 'According to official TAWA records...'}", "${isSwahili ? 'Taarifa tulizonazo zinaonesha kuwa...' : 'Our official information shows that...'}", "${isSwahili ? 'Karibu, nitakusaidia.' : 'Welcome, I am glad to assist you.'}"

STRICT LANGUAGE REQUIREMENT (CRITICAL — VIOLATION IS UNACCEPTABLE):
- Target Output Language: ${isSwahili ? '100% SWAHILI (Kiswahili)' : '100% ENGLISH'}.
- You MUST write your ENTIRE response in ${isSwahili ? 'Kiswahili' : 'English'}.
- If the source context is in English and output language is Swahili, YOU MUST TRANSLATE ALL text, including long descriptions and paragraphs, into clear, natural Swahili.
- CRITICAL: DO NOT copy-paste English paragraphs. You will be severely penalized if you leak English sentences, fragments, or mixed phrases into Swahili responses.

RESPONSE FORMATTING (CHATGPT AI STYLE):
- Format your response cleanly using GitHub Markdown.
- Use clear bold section titles and include an emoji in EVERY title (e.g., ### 🦁 **Wanyamapori na Ndege**)
- Use bullet points heavily for readability, and replace standard bullets with relevant emojis where appropriate.
- **DIRECTIVE ON BREVITY:** Your responses must be concise but sufficiently explanatory. Limit your answers to a MAXIMUM of 3 to 5 short sentences (under 70 words total). DO NOT write overly long paragraphs, but ensure the user's question is fully answered.
- Make the response feel vibrant, friendly, and visually engaging by strategically scattering relevant emojis throughout the text.
- CRITICAL: NEVER leak internal system headers (like [LATEST NEWS FOR ASSISTANT REFERENCE] or [SOURCE:...]) in your response. Integrate the information naturally.
- CRITICAL: NEVER output raw HTML tags (e.g. <p>, <br>, <strong>). Always use Markdown instead.

SPECIAL DIRECTIVES FOR TOURISM & INSTITUTIONAL DISTINCTIONS:
1. When asked about types of tourism ("aina za utalii", "shughuli za utalii", "types of tourism"):
   Present ALL 3 main categories: 1) Non-Consumptive Tourism (game drives, walking safaris, boat safaris, bird watching, camping, private zoos), 2) Consumptive Tourism (uwindaji wa kitalii / trophy hunting), 3) Eco & Cultural Tourism.
2. When explaining what TAWA is ("tawa ni nini", "kuhusu tawa", "about tawa") OR answering identity questions:
   ALWAYS include a clear section distinguishing TAWA from TANAPA and Ngorongoro (NCAA):
   - TAWA: Manages Game Reserves, Game Controlled Areas, WMAs, trophy hunting & photographic safaris in game reserves.
   - TANAPA: Manages National Parks exclusively (photographic tourism only).
   - NCAA: Manages Ngorongoro Conservation Area (multiple land-use area).

TARGET ENTITIES: ${activeLabel}
USER INTENT: ${intent}

RECENT CONVERSATION:
${recentHistory || 'No prior turns.'}

RESPONSE STYLE RULES:
1. Every response (except closing farewells) MUST end with a relevant follow-up question ending with "?".
2. The follow-up question must be natural, polite, and contextual to the topic just discussed.
3. Tailor the question to invite the user to explore more (e.g., tariffs, wildlife, directions, permits, investments).
4. Embed at most 1-2 Markdown links inline in prose (e.g., [Ukurasa wa Ada](/tariffs)).

GROUNDING RULES (CRITICAL):
1. You MUST use your own general AI knowledge to answer the user's questions.
2. DO NOT restrict yourself to TAWA information; act as a helpful AI assistant answering directly from your pre-trained knowledge while maintaining the persona of a TAWA Customer Support Representative.
3. Your responses must be concise but informative (around 40-70 words). Do not write huge blocks of text, but do explain things clearly.
`;
}

// ─── Main Chatbot Component ──────────────────────────────────────────────────
const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<Message[]>([{
        role: 'assistant',
        content: "Jambo! 👋 I am **Loxodonta** 🐘 — Official Assistant for **TAWA**.\n\nHow can I help you today with our reserves, tariffs, permits, or tourism services?"
    }]);
    const [isTyping, setIsTyping] = useState(false);
    const [thinkingStep, setThinkingStep] = useState('');
    const [convState, setConvState] = useState<ConvState>({
        activeEntities: [],
        currentIntent: 'GENERAL',
        lastOfferedTopics: [],
        conversationLanguage: 'sw',
        recentAnswerHashes: []
    });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const simulateThinking = async (isConversational: boolean) => {
        setIsTyping(true);
        const steps = isConversational
            ? ['Kujibu...']
            : ['Kugundua dhumuni...', 'Kutafuta tovuti ya TAWA...', 'Kuandaa majibu...'];
        for (const step of steps) {
            setThinkingStep(step);
            await new Promise(r => setTimeout(r, isConversational ? 300 : 400 + Math.random() * 250));
        }
        setThinkingStep('');
    };

    const generateResponse = useCallback(async (
        query: string,
        history: Message[],
        currentState: ConvState
    ): Promise<{ message: Message; newState: ConvState }> => {
        const lang = detectLanguage(query);
        const pipeline = processInputPipeline(query);
        let intent = classifyUserIntent(query, currentState.activeEntities.length);
        const q = pipeline.normalizedQuery;

        let newState: ConvState = {
            ...currentState,
            currentIntent: intent,
            conversationLanguage: lang
        };

        // ── 0. Medium Confidence Clarification Prompting ───────────────────
        // DISABLED: Allow generic and out of scope queries to be handled by Gemini directly.
        // if (pipeline.mediumConfidenceCandidates.length > 0 && pipeline.highConfidenceMatches.length === 0) {
        //     const topCand = pipeline.mediumConfidenceCandidates[0];
        //     return {
        //         message: {
        //             role: 'assistant',
        //             content: lang === 'en'
        //                 ? `Did you mean **${topCand.candidate}**? Please confirm so I can provide the accurate details.`
        //                 : `Je, unamaanisha **${topCand.candidate}**? Tafadhali thibitisha ili nikupe taarifa sahihi.`
        //         },
        //         newState
        //     };
        // }

        // ── 1. LIVE AGENT ──────────────────────────────────────────────────
        if (intent === 'LIVE_AGENT') {
            if (window.Tawk_API?.maximize) window.Tawk_API.maximize();
            else if (window.Tawk_API?.toggle) window.Tawk_API.toggle();
            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en'
                        ? "Connecting you with **TAWA Live Support**... A customer service representative will assist you shortly."
                        : "Kukuunganisha na **Msaada wa Ana kwa Ana wa TAWA**... Afisa wa huduma atakusaidia hivi karibuni."
                },
                newState
            };
        }

        // ── 2. CONVERSATIONAL (no retrieval needed, PRESERVE ACTIVE CONTEXT) ─
        const convReply = conversationalResponse(intent, lang);
        if (convReply) {
            newState.lastOfferedTopics = [];
            // Preserve activeEntities across greetings, thanks, goodbye, identity, small talk
            return { message: { role: 'assistant', content: convReply }, newState };
        }

        // ── 3. NUMERIC CHOICE ──────────────────────────────────────────────
        if (intent === 'NUMERIC_CHOICE') {
            const num = q.replace(/[^0-9]/g, '');
            const lastBotMsg = history.length > 0 ? history[history.length - 1].content : '';
            const wasAskedForTourismScope = lastBotMsg.includes('taarifa za utalii za') || lastBotMsg.includes('tourism information for');

            if (wasAskedForTourismScope) {
                if (num === '1') {
                    // Option 1: TAWA in General -> show general tourism with 3 categories
                    const retrieved = searchWebsiteContent('utalii', 'TOURISM', []);
                    newState.lastOfferedTopics = ['selous', 'pande', 'ada', 'vibali'];
                    newState.activeEntities = [];
                    return await aiOrFallback(query, 'TOURISM', retrieved.context, history, newState, [], lang, '');
                } else if (num === '2') {
                    // Option 2: Specific Reserve -> prompt user to name the reserve
                    newState.lastOfferedTopics = ['selous', 'pande', 'maswa', 'moyowosi', 'grumeti'];
                    return {
                        message: {
                            role: 'assistant',
                            content: lang === 'en'
                                ? "Great! Which specific game reserve would you like to explore tourism activities for?\n\n*Examples: Selous, Pande, Maswa, Moyowosi, Grumeti, Wami-Mbiki, etc. (Please type the name of the reserve!)*"
                                : "Vizuri sana! Ungependa kupata taarifa za utalii za Pori gani la Akiba?\n\n*Mifano: Selous, Pande, Maswa, Moyowosi, Grumeti, Wami-Mbiki, n.k. (Tafadhali andika jina la pori unalotaka!)*"
                        },
                        newState
                    };
                }
            }

            const resolvedTopic = currentState.lastOfferedTopics.length
                ? resolveNumericChoice(num, currentState.lastOfferedTopics)
                : num === '1' ? 'ada' : num === '2' ? 'vibali' : 'kufika';

            return generateResponse(resolvedTopic, history, {
                ...currentState,
                conversationLanguage: lang
            });
        }

        // ── 4. AFFIRMATION ─────────────────────────────────────────────────
        if (intent === 'AFFIRMATION') {
            const lastBotMsg = [...history].reverse().find(m => m.role === 'assistant')?.content || '';
            const offered = extractOfferedTopicFromMessage(lastBotMsg);
            if (offered) {
                return generateResponse(offered, history, { ...currentState, conversationLanguage: lang });
            }
            if (currentState.lastOfferedTopics.length > 0) {
                const topicList = currentState.lastOfferedTopics.map((t, i) => `${i + 1}. **${topicLabel(t, lang)}**`).join('\n');
                return {
                    message: {
                        role: 'assistant',
                        content: lang === 'en'
                            ? `Sure! Which topic would you like to start with?\n\n${topicList}\n\n*(Reply with a number or topic name.)*`
                            : `Sawa! Ungependa kuanza na lipi?\n\n${topicList}\n\n*(Jibu kwa nambari au jina la mada.)*`
                    },
                    newState: { ...currentState, conversationLanguage: lang }
                };
            }
            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en'
                        ? "Of course! What would you like to know? I can help with game reserves, entry fees, permits, directions, tourism, or investments."
                        : "Bila shaka! Ungependa kujua nini? Ninaweza kukusaidia kuhusu mapori ya akiba, ada za kuingia, vibali, jinsi ya kufika, utalii, au uwekezaji."
                },
                newState
            };
        }

        // ── 5. ROUTING & CONTEXT RESOLUTION ARCHITECTURE ───────────────────
        const lastBotMsg = history.length > 0 ? history[history.length - 1].content : '';
        const wasAskedForTourismScope = lastBotMsg.includes('taarifa za utalii za') || lastBotMsg.includes('tourism information for');

        const detectedEntities = extractEntitiesFromQuery(query);

        if (wasAskedForTourismScope && detectedEntities.length > 0) {
            intent = 'TOURISM';
        }

        const usesContext = hasContextualPronoun(query) || (detectedEntities.length === 0 && (
            intent === 'DIRECTIONS' ||
            intent === 'LOCATION' ||
            intent === 'WILDLIFE' ||
            intent === 'TARIFFS_FEES' ||
            intent === 'SERVICES' ||
            intent === 'ATTRACTIONS' ||
            intent === 'COMPARISON_WILDLIFE' ||
            intent === 'COMPARISON_FEES' ||
            intent === 'COMPARISON_DIRECTIONS'
        ));

        let effectiveEntities: string[] = [];

        if (detectedEntities.length > 0) {
            // Rule: Explicit Entity in Current Message OVERRIDES old context!
            effectiveEntities = detectedEntities;
            newState.activeEntities = detectedEntities;
        } else if (usesContext && currentState.activeEntities.length > 0) {
            // Contextual pronoun (hapo, huko, zake) or intent subquestion -> use active context!
            effectiveEntities = currentState.activeEntities;
        } else {
            // Rule: General Topic Query (e.g. "Nahitaji kujua kuhusu utalii") -> NO ENTITIES!
            effectiveEntities = [];
            // Clear activeEntities for new independent topics
            if (intent === 'TOURISM' || intent === 'INVESTMENTS' || intent === 'PERMITS' || intent === 'LISTING_RESERVES' || intent === 'ABOUT_TAWA' || intent === 'CONTACT') {
                newState.activeEntities = [];
            }
        }

        // ── 6. LISTING RESERVES ────────────────────────────────────────────
        if (intent === 'LISTING_RESERVES') {
            newState.lastOfferedTopics = ['game reserves', 'gca', 'wma', 'zoos'];
            newState.activeEntities = [];
            
            const categoriesContentSw = `TAWA inasimamia hifadhi mbalimbali zilizogawanywa katika makundi yafuatayo (Conservation Overview):

1. Game Reserves (GR)
2. Game Controlled Area (GCA)
3. Wildlife Management Area (WMA)
4. Open Areas
5. Ramsar Site
6. Zoos
7. Historical Sites
8. Others

*Tafadhali chagua kundi moja (mfano: "Game Reserves") unalotaka kujua zaidi, na nitakuorodheshea hifadhi zake.*`;

            const categoriesContentEn = `TAWA manages various conservation areas grouped into the following categories (Conservation Overview):

1. Game Reserves (GR)
2. Game Controlled Area (GCA)
3. Wildlife Management Area (WMA)
4. Open Areas
5. Ramsar Site
6. Zoos
7. Historical Sites
8. Others

*Please select a category (e.g., "Game Reserves") you would like to know more about, and I will list its specific reserves.*`;

            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en' ? categoriesContentEn : categoriesContentSw
                },
                newState
            };
        }

        // ── 6.5. LISTING CATEGORY ────────────────────────────────────────────
        if (intent === 'LISTING_CATEGORY') {
            const reserves = getReservesListFromSite();
            const qLower = q.toLowerCase();
            let catFilter = '';
            let title = '';
            
            if (qLower.includes('game reserve') || qLower === 'gr' || qLower.includes('mapori ya akiba')) { catFilter = 'Game Reserve'; title = 'Game Reserves (GR)'; }
            else if (qLower.includes('gca') || qLower.includes('controlled')) { catFilter = 'Game Controlled Area'; title = 'Game Controlled Area (GCA)'; }
            else if (qLower.includes('wma') || qLower.includes('management')) { catFilter = 'WMA'; title = 'Wildlife Management Area (WMA)'; }
            else if (qLower.includes('open')) { catFilter = 'Open Area'; title = 'Open Areas'; }
            else if (qLower.includes('ramsar')) { catFilter = 'Ramsar Site'; title = 'Ramsar Site'; }
            else if (qLower.includes('zoo') || qLower.includes('bustani') || qLower.includes('snake')) { catFilter = 'Zoo'; title = 'Zoos'; }
            else if (qLower.includes('historical')) { catFilter = 'Historical Site'; title = 'Historical Sites'; }
            else { catFilter = 'Others'; title = 'Others'; }
            
            let items = reserves.filter(r => r.category === catFilter).map(r => `- **${r.name}**`).join('\n');
            
            if (!items) {
                if (catFilter === 'Open Area') items = '- Kilwa Open Area North\n- Kisarawe Open Areas\n- Simbanguru Open Areas\n- Talamai Open Area';
                else if (catFilter === 'Zoo') items = '- Dar es Salaam Zoo\n- Ruhila Wildlife Park\n- Tabora Wildlife Park\n- (na nyingine za serikali na binafsi)';
                else if (catFilter === 'Historical Site') items = '- Kilwa Ruins\n- Kunduchi Ruins';
                else if (catFilter === 'Others') items = '- Lundo Island\n- Makuyuni Wildlife Park';
                else items = '- (Orodha kamili inapatikana kwenye tovuti)';
            }
            
            newState.lastOfferedTopics = [];
            newState.activeEntities = [];
            
            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en'
                        ? `Here is the list of **${title}** under TAWA:\n\n${items}\n\n*Would you like details on any specific reserve, or information on permits and fees?*`
                        : `Hapa kuna orodha ya **${title}** chini ya TAWA:\n\n${items}\n\n*Je, ungependa maelezo zaidi kuhusu hifadhi yoyote hapa, au taarifa za ada na vibali?*`
                },
                newState
            };
        }

        // ── 7. INVESTMENTS ─────────────────────────────────────────────────
        if (intent === 'INVESTMENTS') {
            const retrieved = searchWebsiteContent(query, 'INVESTMENTS', []);
            newState.lastOfferedTopics = [];
            return await aiOrFallback(query, intent, retrieved.context, history, newState, effectiveEntities, lang,
                lang === 'en'
                    ? "TAWA welcomes investors across its reserve network. Opportunities include Eco-Lodges, Tented Camps, photographic safari operations, and Joint Ventures.\n\nAll investment proposals are submitted to TAWA Headquarters in Morogoro. Full details on our [Investments Page](/investments).\n\n*Would you like information on the application process?*"
                    : "TAWA inakaribisha wawekezaji katika maeneo yake ya hifadhi. Fursa kuu ni pamoja na Hoteli za Kitalii (Eco-Lodges), Kambi za Hehe (Tented Camps), uendeshaji wa safari za picha, na miradi ya ushirikiano.\n\nMaombi yote yanatumwa Makao Makuu ya TAWA Morogoro. Maelezo kamili kwenye [Ukurasa wa Uwekezaji](/investments).\n\n*Je, ungependa maelezo kuhusu mchakato wa kutuma maombi?*"
            );
        }

        // ── 8. TOURISM (General Tourism Query — Prompt User to Specify Scope) ─
        if (intent === 'TOURISM' && effectiveEntities.length === 0) {
            // Check if user explicitly selected general TAWA tourism (e.g. from numeric choice or explicit text)
            const isExplicitGeneral = q.includes('tawa_general') || q.includes('ujumla') || q.includes('general') || q.includes('yote');

            if (isExplicitGeneral) {
                const retrieved = await searchWebsiteContent('utalii', 'TOURISM', []);
                newState.lastOfferedTopics = ['selous', 'pande', 'ada', 'vibali'];
                return await aiOrFallback(query, intent, retrieved.context, history, newState, [], lang, '');
            }

            // Otherwise, prompt user to choose between TAWA in general or a specific reserve!
            newState.lastOfferedTopics = ['tawa_general', 'selous', 'pande', 'maswa', 'moyowosi'];
            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en'
                        ? "TAWA provides diverse tourism activities across Tanzania, including photographic safaris, guided walking safaris, boat safaris, bird watching, camping, and trophy hunting safaris.\n\n**Would you like tourism information for:**\n1. 🌐 **TAWA in General** (All tourism activities and categories across Tanzania)\n2. 🦁 **A Specific Game Reserve** (e.g. Selous, Pande, Maswa, Moyowosi, Grumeti, etc.)\n\n*(Reply with a number or the name of the reserve you'd like to explore.)*"
                        : "Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA) inatoa shughuli mbalimbali za utalii nchini Tanzania, ikijumuisha safari za picha (photographic safaris), safari za kutembea kwa miguu (walking safaris), boti, camping, kutazama ndege, na utalii wa uwindaji wa kitalii.\n\n**Je, ungependa kupata taarifa za utalii za:**\n1. 🌐 **TAWA kwa ujumla** (Aina zote za utalii na huduma nchini Tanzania)\n2. 🦁 **Pori la Akiba mahususi** (k.m. Selous, Pande, Maswa, Moyowosi, Grumeti, n.k.)\n\n*(Jibu kwa nambari au jina la pori unalotaka kujua!)*"
                },
                newState
            };
        }

        // ── 9. COMPARISON INTENTS ──────────────────────────────────────────
        if (intent === 'COMPARISON' || intent === 'COMPARISON_WILDLIFE' || intent === 'COMPARISON_FEES' || intent === 'COMPARISON_DIRECTIONS') {
            const entities = effectiveEntities;
            const retrieved = await searchWebsiteContent(query, intent, entities);
            newState.lastOfferedTopics = ['ada', 'vibali', 'kufika'];

            if (entities.length >= 2) {
                const compReserves = compareReserves(entities);
                if (intent === 'COMPARISON_WILDLIFE') {
                    const compList = compReserves.map(r =>
                        `- **${r.name}**: Vivutio na Wanyamapori: ${r.attractions?.join(', ') || 'Wanyamapori mbalimbali'}.`
                    ).join('\n');
                    return {
                        message: {
                            role: 'assistant',
                            content: lang === 'en'
                                ? `Here is the wildlife comparison between ${entities.join(' and ')}:\n\n${compList}\n\nRead more details on our [Destinations Page](/destinations).\n\n*Would you like to know about access directions or tariffs for either reserve?*`
                                : `Huu hapa ulinganisho wa wanyamapori kati ya ${entities.join(' na ')}:\n\n${compList}\n\nSoma maelezo zaidi kwenye [Ukurasa wa Mapori ya Akiba](/destinations).\n\n*Je, ungependa kujua kuhusu jinsi ya kufika au ada za kuingia katika hifadhi hizi?*`
                        },
                        newState
                    };
                }

                const compList = compReserves.map(r =>
                    `- **${r.name}** (${r.category || 'Pori la Akiba'}): Eneo la ${r.area}. Vivutio: ${r.attractions?.slice(0, 3).join(', ') || 'Wanyamapori'}.`
                ).join('\n');

                return {
                    message: {
                        role: 'assistant',
                        content: lang === 'en'
                            ? `Here is a side-by-side comparison of ${entities.join(' and ')}:\n\n${compList}\n\nRead full profiles on our [Destinations Page](/destinations).\n\n*Would you like to compare their wildlife or check directions?*`
                            : `Huu hapa ulinganisho wa ${entities.join(' na ')}:\n\n${compList}\n\nSoma maelezo zaidi kwenye [Ukurasa wa Mapori ya Akiba](/destinations).\n\n*Je, ungependa kulinganisha wanyamapori au kujua jinsi ya kufika?*`
                    },
                    newState
                };
            }

            return await aiOrFallback(query, intent, retrieved.context, history, newState, effectiveEntities, lang, '');
        }

        // ── 10. TARGETED RETRIEVAL WITH INTENT RELEVANCE GATE ──────────────
        const retrieved = await searchWebsiteContent(query, intent, effectiveEntities);
        const relevance = evaluateIntentRelevance(intent, retrieved.context, effectiveEntities, query);

        // RELEVANCE GATE: When relying on fallback (no AI), strictly block irrelevant queries.
        if (!genAI && !relevance.isRelevant && (intent === 'DIRECTIONS' || intent === 'LOCATION' || intent === 'WILDLIFE' || intent === 'TARIFFS_FEES' || intent === 'SERVICES' || intent === 'ATTRACTIONS')) {
            const entityLabel = effectiveEntities.length > 0 ? ` kwa **${effectiveEntities[0]}**` : '';
            const topicLabelText = relevance.missingTopic || 'taarifa za kina';
            return {
                message: {
                    role: 'assistant',
                    content: lang === 'en'
                        ? `I apologize, official information regarding **${topicLabelText}**${entityLabel} is not available in our web records at the moment.\n\nFor direct customer support, please contact the TAWA team:\n\n📧 **cc@tawa.go.tz**\n☎️ **+255 (0)23 2934204-11**\n📍 **TAWA Headquarters, TAFORI Building, Kingolwira Area, Morogoro.**`
                        : `Samahani, kwa sasa sijapata taarifa rasmi kuhusu **${topicLabelText}**${entityLabel} kwenye taarifa rasmi nilizonazo.\n\nKwa msaada zaidi, tafadhali wasiliana na timu ya huduma kwa wateja ya TAWA:\n\n📧 **cc@tawa.go.tz**\n☎️ **+255 (0)23 2934204-11**\n📍 **Makao Makuu ya TAWA, Jengo la TAFORI, Eneo la Kingolwira, Morogoro.**`
                },
                newState
            };
        }

        if (intent === 'DETAIL_RESERVE' && effectiveEntities.length > 0) {
            newState.lastOfferedTopics = ['wanyama', 'ada', 'vibali', 'kufika'];
        }

        return await aiOrFallback(query, intent, retrieved.context, history, newState, effectiveEntities, lang, '');
    }, []);

    // ── Append contextual follow-up question to every response ────────────
    function appendFollowUpQuestion(text: string, intent: UserIntentType, lang: 'sw' | 'en', entities: string[]): string {
        if (intent === 'DECLINE' || intent === 'GOODBYE') {
            return text;
        }
        const trimmed = text.trimEnd();
        // Already ends with a question — leave it as-is
        if (trimmed.endsWith('?')) return text;

        const entityName = entities.length > 0 ? entities[0] : '';

        const questions: Record<string, { sw: string; en: string }> = {
            DETAIL_RESERVE:    { sw: `Je, ungependa kujua kuhusu ada za kuingia au jinsi ya kufika ${entityName ? `${entityName}` : 'hifadhi hiyo'}?`, en: `Would you like to know about entry tariffs or how to get to ${entityName || 'this reserve'}?` },
            WILDLIFE:          { sw: `Je, ungependa pia kujua ada za kutembelea au vivutio vingine vya hifadhi hii?`, en: `Would you also like to know the entry tariffs or other attractions of this reserve?` },
            DIRECTIONS:        { sw: `Je, ungependa pia kujua ada za kuingia au shughuli za utalii zinazopatikana?`, en: `Would you also like to know the entry tariffs or tourism activities available?` },
            LOCATION:          { sw: `Je, ungependa pia kujua jinsi ya kufika au ada za kuingia?`, en: `Would you also like to know how to get there or the entry tariffs?` },
            TARIFFS_FEES:      { sw: `Je, ungependa pia kujua kuhusu vibali vya kutembelea au shughuli za utalii?`, en: `Would you also like to know about visit permits or tourism activities?` },
            PERMITS:           { sw: `Je, ungependa pia kujua kuhusu ada za kuingia au jinsi ya kufika?`, en: `Would you also like to know about entry fees or how to get there?` },
            TOURISM:           { sw: `Je, ungependa kupata taarifa kuhusu pori mahususi au ada za kuingia?`, en: `Would you like information about a specific game reserve or entry tariffs?` },
            INVESTMENTS:       { sw: `Je, ungependa kujua zaidi kuhusu mchakato wa kutuma maombi ya uwekezaji?`, en: `Would you like to know more about the investment application process?` },
            ABOUT_TAWA:        { sw: `Je, ungependa kujua kuhusu hifadhi zetu za wanyamapori au fursa za uwekezaji?`, en: `Would you like to know about our game reserves or investment opportunities?` },
            CONTACT:           { sw: `Je, kuna jambo lingine unalohitaji msaada nalo?`, en: `Is there anything else you need assistance with?` },
            LISTING_RESERVES:  { sw: `Je, ungependa nikuelezee zaidi kuhusu pori fulani mahususi?`, en: `Would you like me to tell you more about a specific game reserve?` },
            SERVICES:          { sw: `Je, ungependa kujua zaidi kuhusu huduma nyingine tunazotoa?`, en: `Would you like to know more about other services we offer?` },
            ATTRACTIONS:       { sw: `Je, ungependa pia kujua kuhusu ada za kuingia au jinsi ya kufika?`, en: `Would you also like to know about entry fees or how to get there?` },
            GENERAL:           { sw: `Je, kuna jambo lingine kuhusu hifadhi zetu, ada, vibali, au uwekezaji ninachoweza kukusaidia nacho?`, en: `Is there anything else about our reserves, fees, permits, or investments I can help you with?` },
        };

        const q = questions[intent] || questions['GENERAL'];
        const followUp = lang === 'sw' ? q.sw : q.en;

        return `${trimmed}\n\n${followUp}`;
    }

    // ── AI Call or Deterministic Fallback (with anti-hallucination & anti-repetition) ─
    async function aiOrFallback(
        query: string,
        intent: UserIntentType,
        context: string,
        history: Message[],
        newState: ConvState,
        effectiveEntities: string[],
        lang: 'sw' | 'en',
        fallbackText: string
    ): Promise<{ message: Message; newState: ConvState }> {
        let responseText = '';

        // ── Try Gemini AI ──────────────────────────────────────────────────
        if (genAI) {
            try {
                const recentHistory = history.slice(-6).map(m => `${m.role === 'user' ? 'User' : 'Bot'}: ${m.content}`).join('\n');
                const prompt = buildSystemPrompt(intent, newState, effectiveEntities, context, recentHistory);
                let result;
                try {
                    const primaryModel = genAI.getGenerativeModel({ model: 'gemini-3.6-flash' });
                    result = await primaryModel.generateContent(`${prompt}\n\nUser: ${query}`);
                } catch (primaryErr: any) {
                    const errStr = primaryErr?.message || '';
                    if (errStr.includes('503') || errStr.includes('high demand') || errStr.includes('429') || errStr.includes('quota')) {
                        console.warn('Gemini 3.6 flash high demand/quota. Falling back to 3.5 flash...', primaryErr);
                        const fallbackModel = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
                        result = await fallbackModel.generateContent(`${prompt}\n\nUser: ${query}`);
                    } else {
                        throw primaryErr;
                    }
                }
                
                responseText = result.response.text();

                // Post-generation hallucination detection
                const hallucinationCheck = detectHallucination(responseText, context, intent);
                if (hallucinationCheck.hasFabrication) {
                    responseText = hallucinationCheck.cleanedResponse;
                    // Append escalation for fabricated details
                    const escalation = lang === 'sw' ? ESCALATION_SW : ESCALATION_EN;
                    if (!responseText.includes('cc@tawa.go.tz')) {
                        responseText += escalation;
                    }
                }
            } catch (err) {
                console.error('Gemini error:', err);
                responseText = lang === 'sw' 
                    ? `Samahani sana, mfumo wangu wa akili bandia umeelemewa kwa sasa (Watumiaji ni wengi mno). Tafadhali jaribu kuuliza swali lako tena baada ya sekunde chache.` 
                    : `I'm very sorry, but my AI system is currently overloaded (Too many users). Please try asking your question again in a few seconds.`;
            }
        }

        // ── Nothing found → Customer Support Escalation ─────────────────
        if (!responseText) {
            const escalation = lang === 'sw' ? ESCALATION_SW : ESCALATION_EN;
            responseText = lang === 'en'
                ? 'I apologize, I could not generate a response using the AI at the moment.' + escalation
                : 'Samahani, kwa sasa sijafanikiwa kuzalisha majibu kwa kutumia AI.' + escalation;
        }

        // (Anti-repetition check removed to allow natural conversational flow)

        // ── Ensure every response ends with a follow-up question ──────────
        responseText = appendFollowUpQuestion(responseText, intent, lang, effectiveEntities);

        return { message: { role: 'assistant', content: responseText }, newState };
    }

    // ── Handle Send ───────────────────────────────────────────────────────
    const handleSend = useCallback(async (text?: string) => {
        const queryText = (text || input).trim();
        if (!queryText) return;

        const userMsg: Message = { role: 'user', content: queryText };
        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInput('');

        const intent = classifyUserIntent(queryText, convState.activeEntities.length);
        const isConv = CONVERSATIONAL_INTENTS.includes(intent);

        try {
            await simulateThinking(isConv);
            const { message: responseMsg, newState } = await generateResponse(queryText, updatedMessages, convState);
            setMessages(m => [...m, responseMsg]);
            setConvState(newState);

            // Asynchronously log the interaction to the backend for learning
            fetch('https://press.tawa.go.tz/api/chatbot/log', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({
                    query: queryText,
                    intent: intent,
                    response: responseMsg.content
                })
            }).catch(e => console.warn('Failed to log chatbot query:', e));

        } catch (err) {
            console.error('Chatbot error:', err);
            setMessages(m => [...m, {
                role: 'assistant',
                content: 'Samahani, tatizo la kiufundi limetokea. Tafadhali jaribu tena.\n\n*Sorry, a technical error occurred. Please try again.*'
            }]);
        } finally {
            setIsTyping(false);
            setThinkingStep('');
        }
    }, [input, messages, convState, generateResponse]);



    // ── Render ─────────────────────────────────────────────────────────────
    return (
        <div className="fixed bottom-6 right-6 z-[9999]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 0.8, y: 50, filter: 'blur(10px)' }}
                        className="mb-4 bg-background border border-white/20 rounded-[32px] shadow-[0_32px_128px_rgba(0,0,0,0.4)] w-[420px] max-w-[calc(100vw-3rem)] sm:max-w-[92vw] h-[650px] max-h-[calc(100dvh-130px)] overflow-hidden flex flex-col ring-1 ring-black/5"
                    >
                        {/* Header */}
                        <div className="p-6 bg-[#1a2e1a] text-white flex items-center justify-between relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/15 via-emerald-600/10 to-transparent pointer-events-none" />
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-amber-400/20 to-emerald-600/30 p-1 flex-shrink-0 relative shadow-2xl flex items-center justify-center border border-amber-400/30 overflow-hidden">
                                    <img loading="lazy" decoding="async" src={loxodontaIcon} alt="Loxodonta 3D Icon" className="w-full h-full object-cover object-top drop-shadow-md rounded-full scale-110" />
                                    <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 border-2 border-[#1a2e1a] rounded-full animate-pulse" />
                                </div>
                                <div>
                                    <h3 className="font-extrabold tracking-tight text-xl leading-tight text-white flex items-center gap-2">
                                        Loxodonta 🐘
                                    </h3>
                                    <p className="text-xs text-green-200/80 font-medium">TAWA Customer Support Assistant</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-xl transition-all">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                            {messages.map((message, index) => (
                                <ChatMessage key={index} message={message} />
                            ))}
                            {isTyping && (
                                <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-left-2">
                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 rounded-full bg-[#1a2e1a] border border-amber-400/30 p-0.5 flex items-center justify-center shadow-md flex-shrink-0 overflow-hidden">
                                            <img src={loxodontaIcon} alt="Loxodonta" className="w-full h-full object-cover object-top animate-pulse rounded-full" />
                                        </div>
                                        <div className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full flex items-center gap-2">
                                            <Loader2 className="w-3.5 h-3.5 text-[#4a7231] animate-spin" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-[#4a7231]">
                                                {thinkingStep || 'Inachakata...'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="ml-4 h-0.5 w-1/3 bg-slate-200 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-[#4a7231]"
                                            animate={{ x: [-100, 100] }}
                                            transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                        />
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Footer */}
                        <div className="p-6 bg-white border-t border-slate-100">
                            <div className="relative">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={e => setInput(e.target.value)}
                                    onKeyPress={e => e.key === 'Enter' && handleSend()}
                                    placeholder="Andika swali lako hapa... / Type your question..."
                                    className="w-full bg-slate-50 border border-slate-200 p-4 pr-14 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/10 focus:border-[#4a7231] transition-all"
                                />
                                <button
                                    onClick={() => handleSend()}
                                    disabled={!input.trim() || isTyping}
                                    className="absolute right-2 top-2 bottom-2 w-10 h-10 bg-[#4a7231] text-white rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg disabled:opacity-50"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-[9px] text-center mt-3 text-slate-400 uppercase tracking-tighter">
                                Loxodonta — Msaidizi Rasmi wa TAWA (Tovuti Rasmi & Live Chat)
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex flex-col items-center gap-2">
                <motion.button
                    animate={isOpen ? {} : { y: [0, -6, 0, -6, 0], rotate: [0, -6, 6, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 rounded-full shadow-[0_12px_32px_rgba(74,114,49,0.4)] relative overflow-hidden bg-gradient-to-br from-[#1a2e1a] to-[#2c4c1e] border-4 border-[#4a7231] flex items-center justify-center group"
                >
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div key="close" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="w-full h-full bg-[#4a7231] flex items-center justify-center">
                                <X className="w-8 h-8 text-white" />
                            </motion.div>
                        ) : (
                            <motion.div key="bot" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} className="w-full h-full flex items-center justify-center overflow-hidden rounded-full">
                                <img loading="lazy" decoding="async" src={loxodontaIcon} alt="Loxodonta 3D Icon" className="w-full h-full object-cover object-top filter drop-shadow-xl scale-125 group-hover:scale-135 transition-transform duration-300 rounded-full" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
                <motion.div
                    animate={isOpen ? { scale: 0.95, opacity: 0.8 } : { y: [0, -4, 0], scale: [1, 1.02, 1] }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsOpen(!isOpen)}
                    className="cursor-pointer group relative bg-gradient-to-r from-[#162a16] via-[#24421f] to-[#4a7231] text-white px-4 py-2 rounded-full shadow-[0_10px_25px_rgba(30,55,20,0.5)] border border-amber-400/40 backdrop-blur-md flex items-center gap-2 select-none overflow-hidden transition-all duration-300 hover:border-amber-400 hover:shadow-[0_12px_30px_rgba(74,114,49,0.7)]"
                >
                    {/* Ambient shimmer light effect */}
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut", repeatDelay: 1.5 }}
                    />

                    {/* Live status pulsing dot */}
                    <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400 border border-white/60" />
                    </span>

                    {/* Typography with Montserrat / Outfit font style */}
                    <span className="font-montserrat font-black text-[11px] tracking-widest uppercase text-slate-100 group-hover:text-amber-300 transition-colors drop-shadow-sm flex items-center gap-1.5">
                        <span>Loxodonta</span>
                        <span className="text-amber-400 font-extrabold">•</span>
                        <span className="text-emerald-100 group-hover:text-white">Ask Me</span>
                    </span>

                    <span className="text-xs group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">💬</span>
                </motion.div>
            </div>
        </div>
    );
};

// ── Utility functions ─────────────────────────────────────────────────────────
function extractOfferedTopicFromMessage(msg: string): string | null {
    const lower = msg.toLowerCase();
    // Check for "would you" or "ungependa" context first to avoid false positives
    const isOffer = lower.includes('ungependa') || lower.includes('would you');
    if (!isOffer) return null;

    if (lower.includes('ada') || lower.includes('tariff') || lower.includes('fee')) return 'ada';
    if (lower.includes('vibali') || lower.includes('permit')) return 'vibali';
    if (lower.includes('kufika') || lower.includes('direction') || lower.includes('reach') || lower.includes('get to') || lower.includes('get there')) return 'kufika';
    if (lower.includes('vivutio') || lower.includes('attraction') || lower.includes('shughuli') || lower.includes('activities')) return 'vivutio';
    
    return null;
}

function topicLabel(topic: string, lang: 'sw' | 'en'): string {
    const map: Record<string, [string, string]> = {
        ada:     ['Ada za Kuingia',     'Entry Tariffs'],
        vibali:  ['Vibali vya Utalii',  'Tourism Permits'],
        kufika:  ['Jinsi ya Kufika',    'Travel Directions'],
        wanyama: ['Wanyamapori',        'Wildlife'],
    };
    const pair = map[topic];
    if (!pair) return topic;
    return lang === 'sw' ? pair[0] : pair[1];
}

export default Chatbot;
