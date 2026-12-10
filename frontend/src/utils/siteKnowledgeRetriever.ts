import { destinations } from '../data/destinations';
import { newsData } from '../data/news';
import { announcementsData } from '../data/announcements';
import { privateZoosData } from '../data/privateZoos';
import chatbotKnowledge from '../data/chatbot-knowledge.json';

// ─── Intent Types ────────────────────────────────────────────────────────────
export type UserIntentType =
    | 'GREETING'
    | 'IDENTITY'
    | 'SMALL_TALK'
    | 'THANKS'
    | 'GOODBYE'
    | 'DECLINE'              // "hapana" / "no" / "hapana asante" – closing gracefully
    | 'AFFIRMATION'           // "ndio" / "yes" – advance to what was last offered
    | 'NUMERIC_CHOICE'        // "1" / "2" / "3" – select from last numbered menu
    | 'LISTING_RESERVES'      // "mapori ya akiba ni yapi?"
    | 'LISTING_CATEGORY'      // "game reserves", "gca", etc.
    | 'DETAIL_RESERVE'        // "nieleze kuhusu selous"
    | 'COMPARISON'            // "tofauti kati ya selous na maswa"
    | 'COMPARISON_WILDLIFE'   // "tofauti ya wanyama" (when in comparison context)
    | 'COMPARISON_FEES'       // "tofauti ya ada" (when in comparison context)
    | 'COMPARISON_DIRECTIONS' // "tofauti ya kufika" (when in comparison context)
    | 'INVESTMENTS'
    | 'TARIFFS_FEES'
    | 'PERMITS'
    | 'DIRECTIONS'
    | 'WILDLIFE'
    | 'TOURISM'
    | 'LOCATION'
    | 'SERVICES'
    | 'ATTRACTIONS'
    | 'CONTACT'
    | 'NEWS'
    | 'ZOOS'
    | 'ABOUT_TAWA'
    | 'ORGANIZATIONS'          // "tofauti kati ya TAWA na TANAPA" / "TANAPA vs TAWA"
    | 'HUNTING'
    | 'PAC'                    // Problem Animal Control
    | 'FAQ'
    | 'LIVE_AGENT'
    | 'OUT_OF_SCOPE'
    | 'GENERAL';

// Whether this intent requires a website content lookup (Conversational safety layer skips retrieval)
export const CONVERSATIONAL_INTENTS: UserIntentType[] = [
    'GREETING', 'IDENTITY', 'SMALL_TALK', 'THANKS', 'GOODBYE', 'DECLINE',
    'AFFIRMATION', 'NUMERIC_CHOICE'
];

// ─── Damerau-Levenshtein Distance Algorithm ─────────────────────────────────
export function damerauLevenshteinDistance(a: string, b: string): number {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;

    const d: number[][] = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));

    for (let i = 0; i <= a.length; i++) d[i][0] = i;
    for (let j = 0; j <= b.length; j++) d[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            const cost = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(
                d[i - 1][j] + 1,        // deletion
                d[i][j - 1] + 1,        // insertion
                d[i - 1][j - 1] + cost  // substitution
            );

            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + cost); // transposition
            }
        }
    }
    return d[a.length][b.length];
}

// ─── Contextual Pronoun Check ────────────────────────────────────────────────
export function hasContextualPronoun(query: string): boolean {
    const q = query.toLowerCase();
    const pronouns = ['hapo', 'huko', 'hiyo', 'hizo', 'zake', 'yake', 'eneo hilo', 'hifadhi hiyo', 'hapa', 'hayo', 'haya'];
    return pronouns.some(p => q.includes(p));
}

// ─── Dynamic Vocabulary Extractor ───────────────────────────────────────────
interface VocabItem {
    term: string;
    canonical: string;
    type: 'ENTITY' | 'INTENT_KEYWORD';
    isProtected?: boolean;
    priorityBoost?: number;
}

let vocabularyIndex: VocabItem[] = [];

// Protected Official Entities (MUST NEVER be fuzzy corrected to generic words like "sawa")
const PROTECTED_OFFICIAL_ENTITIES = new Set([
    'tawa', 'mnrt', 'tanapa', 'ncaa', 'tfs', 'tawiri',
    'pande', 'selous', 'maswa', 'moyowosi', 'ikorongo', 'grumeti',
    'lukwati', 'piti', 'rungwa', 'kizigo', 'muhesi', 'ugalla'
]);

// ─── Wildlife Terms Exclusion Set (never match these to reserve entities) ────
export const WILDLIFE_TERMS = new Set([
    // Mammals - Swahili
    'simba', 'tembo', 'ndovu', 'nyati', 'mbogo', 'chui', 'kifaru', 'twiga',
    'pundamilia', 'kiboko', 'nyumbu', 'fisi', 'duma', 'tumbili', 'pofu',
    'swala', 'swala pala', 'swala granti', 'mbwa mwitu',
    // Reptiles
    'mamba', 'chatu', 'kobe',
    // Birds
    'broadbill', 'nightjar', 'sunbird', 'chozi', 'tai', 'tai marshall',
    // Mammals - English
    'lion', 'lions', 'elephant', 'elephants', 'buffalo', 'buffalos', 'leopard', 'leopards',
    'rhino', 'rhinos', 'rhinoceros', 'giraffe', 'giraffes',
    'zebra', 'zebras', 'hippo', 'hippos', 'hippopotamus', 'wildebeest', 'wildebeests',
    'hyena', 'hyenas', 'cheetah', 'cheetahs', 'eland', 'elands',
    'impala', 'impalas', 'gazelle', 'gazelles', 'monkey', 'monkeys', 'vervet', 'vervet monkey',
    'python', 'pythons', 'crocodile', 'crocodiles', 'tortoise', 'tortoises', 'eagle', 'eagles',
    'martial eagle',
    // Generic animal words
    'wanyama', 'ndege', 'mnyama', 'animal', 'animals', 'wildlife', 'bird', 'birds', 'reptile', 'reptiles'
]);

function buildVocabularyIndex() {
    if (vocabularyIndex.length > 0) return;

    // 0. Protected Core Acronyms & Entities (Highest Priority)
    vocabularyIndex.push({ term: 'tawa', canonical: 'TAWA', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });
    vocabularyIndex.push({ term: 'mnrt', canonical: 'MNRT', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });
    vocabularyIndex.push({ term: 'tanapa', canonical: 'TANAPA', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });
    vocabularyIndex.push({ term: 'ncaa', canonical: 'NCAA', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });
    vocabularyIndex.push({ term: 'tfs', canonical: 'TFS', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });
    vocabularyIndex.push({ term: 'tawiri', canonical: 'TAWIRI', type: 'ENTITY', isProtected: true, priorityBoost: 0.50 });

    // 0b. Protected Wildlife Terms (Ensure direct exact match, prevent fuzzy matching to reserve names)
    WILDLIFE_TERMS.forEach(term => {
        vocabularyIndex.push({
            term: term.toLowerCase(),
            canonical: term,
            type: 'INTENT_KEYWORD',
            isProtected: true,
            priorityBoost: 0.40
        });
    });

    // 1. Entities from website destinations
    destinations.forEach(d => {
        const canonical = d.name;
        vocabularyIndex.push({ term: d.name.toLowerCase(), canonical, type: 'ENTITY', isProtected: true, priorityBoost: 0.40 });
        vocabularyIndex.push({ term: d.id.toLowerCase(), canonical, type: 'ENTITY', isProtected: true, priorityBoost: 0.40 });
        const nameParts = d.name.toLowerCase().split(' ');
        nameParts.forEach(part => {
            if (part.length > 3 && part !== 'game' && part !== 'reserve' && !WILDLIFE_TERMS.has(part)) {
                vocabularyIndex.push({ term: part, canonical, type: 'ENTITY', isProtected: true, priorityBoost: 0.30 });
            }
        });
    });

    // 2. Intent keywords & Swahili/English terms (including common typos)
    const intentKeywords: { term: string; canonical: string }[] = [
        { term: 'habari', canonical: 'habari' },
        { term: 'habar', canonical: 'habari' },
        { term: 'habri', canonical: 'habari' },
        { term: 'jambo', canonical: 'jambo' },
        { term: 'mambo', canonical: 'mambo' },
        { term: 'hello', canonical: 'hello' },
        { term: 'hellow', canonical: 'hello' },
        { term: 'helo', canonical: 'hello' },
        { term: 'hallo', canonical: 'hello' },
        { term: 'sawa', canonical: 'sawa' },
        { term: 'asante', canonical: 'asante' },
        { term: 'kwaheri', canonical: 'kwaheri' },
        { term: 'wewe ni nani', canonical: 'wewe ni nani' },
        { term: 'wewe nani', canonical: 'wewe ni nani' },
        { term: 'unaitwa nani', canonical: 'wewe ni nani' },
        { term: 'uwekezaji', canonical: 'uwekezaji' },
        { term: 'vibali', canonical: 'vibali' },
        { term: 'ada', canonical: 'ada' },
        { term: 'kufika', canonical: 'kufika' },
        { term: 'nafikaje', canonical: 'nafikaje' },
        { term: 'usafiri', canonical: 'usafiri' },
        { term: 'wanyama', canonical: 'wanyama' },
        { term: 'vivutio', canonical: 'vivutio' },
        { term: 'huduma', canonical: 'huduma' },
        { term: 'tofauti', canonical: 'tofauti' },
        { term: 'linganisha', canonical: 'linganisha' },
        { term: 'utalii', canonical: 'utalii' },
        { term: 'game', canonical: 'game' },
        { term: 'reserve', canonical: 'reserve' },
        { term: 'reserves', canonical: 'reserves' },
        { term: 'gca', canonical: 'gca' },
        { term: 'wma', canonical: 'wma' },
        { term: 'zoo', canonical: 'zoo' },
        { term: 'zoos', canonical: 'zoos' },
        { term: 'open', canonical: 'open' },
        { term: 'ramsar', canonical: 'ramsar' },
        { term: 'uwindaji', canonical: 'uwindaji' },
        { term: 'hunting', canonical: 'hunting' },
        { term: 'vitalu', canonical: 'vitalu' },
        { term: 'michezo', canonical: 'michezo' },
        { term: 'uvuvi', canonical: 'uvuvi' },
        { term: 'pac', canonical: 'pac' },
        { term: 'fidia', canonical: 'fidia' },
        { term: 'ujangili', canonical: 'ujangili' }
    ];

    intentKeywords.forEach(ik => {
        vocabularyIndex.push({ term: ik.term, canonical: ik.canonical, type: 'INTENT_KEYWORD', isProtected: true, priorityBoost: 0 });
    });
}

// ─── Token & N-Gram Fuzzy Pipeline ──────────────────────────────────────────
export interface FuzzyMatchResult {
    originalInput: string;
    normalizedQuery: string;
    highConfidenceMatches: { token: string; canonical: string; type: 'ENTITY' | 'INTENT_KEYWORD' }[];
    mediumConfidenceCandidates: { token: string; candidate: string; score: number }[];
}

export function processInputPipeline(query: string): FuzzyMatchResult {
    buildVocabularyIndex();

    const originalInput = query;
    let clean = query.toLowerCase().replace(/[^\w\s]/gi, ' ').replace(/\s+/g, ' ').trim();
    const tokens = clean.split(' ').filter(t => t.length > 0);

    const highMatches: { token: string; canonical: string; type: 'ENTITY' | 'INTENT_KEYWORD' }[] = [];
    const mediumCandidates: { token: string; candidate: string; score: number }[] = [];

    const phrasesToTest: string[] = [];
    for (let i = 0; i < tokens.length; i++) {
        phrasesToTest.push(tokens[i]);
        if (i < tokens.length - 1) {
            phrasesToTest.push(`${tokens[i]} ${tokens[i + 1]}`);
        }
    }

    phrasesToTest.forEach(phrase => {
        if (phrase.length < 3) return;

        // Stage 1 & 2: Check for EXACT match against vocabulary (especially protected entities and wildlife!)
        const exactMatch = vocabularyIndex.find(item => item.term === phrase);
        if (exactMatch) {
            highMatches.push({ token: phrase, canonical: exactMatch.canonical, type: exactMatch.type });
            return; // Exact match found! Do NOT compare against generic fuzzy candidates.
        }

        // Stage 4: Scored Fuzzy Evaluation for unknown / misspelled tokens
        let bestMatch: VocabItem | null = null;
        let bestDistance = 999;
        let bestScore = 0;

        vocabularyIndex.forEach(item => {
            const dist = damerauLevenshteinDistance(phrase, item.term);
            const maxLen = Math.max(phrase.length, item.term.length);
            const baseScore = 1 - dist / maxLen;

            // Entity Priority Boost
            const boost = (item.isProtected ? 0.30 : 0) + (item.type === 'ENTITY' ? 0.15 : 0);
            const compositeScore = baseScore + boost;

            if (dist < bestDistance || (dist === bestDistance && compositeScore > bestScore)) {
                bestDistance = dist;
                bestScore = compositeScore;
                bestMatch = item;
            }
        });

        const maxLen = bestMatch ? Math.max(phrase.length, (bestMatch as VocabItem).term.length) : 1;
        const pureSimilarity = 1 - bestDistance / maxLen;

        if (bestMatch && pureSimilarity >= 0.78) {
            highMatches.push({ token: phrase, canonical: (bestMatch as VocabItem).canonical, type: (bestMatch as VocabItem).type });
            if (phrase !== (bestMatch as VocabItem).term) {
                clean = clean.replace(new RegExp(`\\b${phrase}\\b`, 'g'), (bestMatch as VocabItem).term);
            }
        } else if (bestMatch && pureSimilarity >= 0.60 && phrase.length >= 4) {
            // ONLY suggest medium candidates for ENTITIES, never for generic keywords, protected entities or wildlife terms
            if (
                (bestMatch as VocabItem).type === 'ENTITY' &&
                !PROTECTED_OFFICIAL_ENTITIES.has(phrase) &&
                !WILDLIFE_TERMS.has(phrase) &&
                !WILDLIFE_TERMS.has((bestMatch as VocabItem).term)
            ) {
                mediumCandidates.push({ token: phrase, candidate: (bestMatch as VocabItem).canonical, score: pureSimilarity });
            }
        }
    });

    return {
        originalInput,
        normalizedQuery: clean,
        highConfidenceMatches: highMatches,
        mediumConfidenceCandidates: mediumCandidates
    };
}

export function normalizeQuery(query: string): string {
    return processInputPipeline(query).normalizedQuery;
}

// ─── Extract Multiple Entities From Query ──────────────────────────────────
export function extractEntitiesFromQuery(query: string): string[] {
    const pipeline = processInputPipeline(query);
    const q = pipeline.normalizedQuery;
    const foundEntities = new Set<string>();

    // If the entire query (after normalization) is just wildlife/animal terms,
    // do NOT match against reserves at all
    const queryTokens = q.split(/\s+/).filter(t => t.length > 0);
    const isAllWildlifeTerms = queryTokens.length > 0 && queryTokens.every(t => WILDLIFE_TERMS.has(t));
    if (isAllWildlifeTerms) {
        return []; // Return empty — let WILDLIFE intent handle this
    }

    destinations.forEach(d => {
        const nameLower = d.name.toLowerCase();
        const idLower = d.id.toLowerCase();
        const firstWord = nameLower.split(' ')[0];

        // Tightened: first-word match only for longer words (>4 chars) to avoid
        // short collisions like "simba" → "umba" (from "Umba River GCA")
        // Also skip if the first word is a wildlife term
        const firstWordOk = firstWord.length > 4 && !WILDLIFE_TERMS.has(firstWord);

        if (q.includes(nameLower) || q.includes(idLower) || (firstWordOk && q.includes(firstWord))) {
            foundEntities.add(d.name);
        }
    });

    if (q.includes('tawa') || q.includes('mamlaka ya usimamizi wa wanyamapori')) {
        foundEntities.add('TAWA');
    }

    pipeline.highConfidenceMatches.forEach(m => {
        // Only add entity matches that are NOT wildlife terms
        if (m.type === 'ENTITY' && !WILDLIFE_TERMS.has(m.token.toLowerCase())) {
            foundEntities.add(m.canonical);
        }
    });

    return Array.from(foundEntities);
}

export function findSpecificReserve(query: string) {
    const entities = extractEntitiesFromQuery(query);
    if (entities.length === 0) return undefined;
    return destinations.find(d => d.name === entities[0]);
}

// ─── Intent Classifier ──────────────────────────────────────────────────────
export function classifyUserIntent(query: string, currentEntitiesCount: number = 0): UserIntentType {
    const pipeline = processInputPipeline(query);
    const q = pipeline.normalizedQuery;

    // 1. Live agent
    if (q.includes('live agent') || q.includes('live chat') || q.includes('mhudumu') || q.includes('ana kwa ana') || (q.includes('human') && q.includes('agent'))) {
        return 'LIVE_AGENT';
    }

    // 2. Identity
    if (
        /^(wewe ni nani|wewe nani|nani wewe|unaitwa nani|jina yako nani|jina lako nani|who are you|who r u|what are you|who is this|who am i talking to)[\s!?.]*$/i.test(q) ||
        q.includes('wewe ni nani') ||
        q.includes('wewe nani') ||
        q.includes('unaitwa nani') ||
        q.includes('jina lako nani') ||
        q.includes('who are you') ||
        q.includes('what is your name') ||
        q.includes('tell me about yourself')
    ) {
        return 'IDENTITY';
    }

    // 3. Greetings (including common typos like "hellow", "habar", "habri", "helo", "hallo")
    if (
        /^(jambo|jamb|habari|habar|habri|habarii|habare|mambo|mamb|sasa|u hali gani|habari yako|uko aje|salamu|hujambo|sijambo|hello|hellow|helo|hallo|helloo|hi|hii|hey|heyy|good morning|good afternoon|good evening|habari za asubuhi|habari za mchana|habari za jioni|mambo vipi|vip)[\s!?.]*$/i.test(q) ||
        q.includes('hellow') || q.includes('habar') || q.includes('habri') || q.includes('helo')
    ) {
        return 'GREETING';
    }

    // 4. Small talk
    if (/how are you|how r u|how do you do|u hali gani|hali gani|uko vipi|habari yako|unafanya vipi|are you ok|are you well/i.test(q)) {
        return 'SMALL_TALK';
    }

    // 5. Thanks
    if (/^(asante|ahsante|thank you|thanks|shukrani|nashukuru|very good|vizuri sana|umefanya vizuri)[\s!?.]*$/i.test(q)) {
        return 'THANKS';
    }

    // 6. Goodbye
    if (/^(kwaheri|bye|goodbye|tutaonana|see you|later|nenda|baadaye|nakwenda|au revoir)[\s!?.]*$/i.test(q)) {
        return 'GOODBYE';
    }

    // 6.5. Decline / Negation ("hapana", "no", "hapana asante", "sihitaji", etc.)
    if (
        /^(hapana|apana|hapana asante|hapana ahsante|sihitaji|hakuna|no|no thanks|no thank you|not now|nope)[\s!?.]*$/i.test(q) ||
        q.includes('hapana asante') ||
        q.includes('no thanks') ||
        q.includes('sihitaji msaada')
    ) {
        return 'DECLINE';
    }

    // 7. Numeric choice
    if (/^[1-9]$/.test(q) || /^namba\s+[1-9]$/.test(q)) {
        return 'NUMERIC_CHOICE';
    }

    // 8. Affirmation
    if (/^(ndio|ndiyo|yes|yeah|yep|okay|sawa|endelea|sure|tafadhali|please|nipe zaidi|niambie zaidi|naomba)[\s!?.]*$/i.test(q)) {
        return 'AFFIRMATION';
    }

    // 9. Organizations Comparison (TAWA vs TANAPA, NCAA, TFS, TAWIRI)
    if (
        q.includes('tanapa') || q.includes('ncaa') || q.includes('tfs') || q.includes('tawiri') ||
        q.includes('hifadhi za taifa') || q.includes('national park') || q.includes('national parks') ||
        q.includes('tawa na tanapa') || q.includes('tawa au tanapa') || q.includes('tawa na taasisi') ||
        q.includes('serengeti ni ya') || q.includes('kilimanjaro ni ya') || q.includes('ngorongoro ni ya')
    ) {
        return 'ORGANIZATIONS';
    }

    // 10. Comparison Intent & Comparison Follow-ups
    const isCompareQuery = q.includes('tofauti') || q.includes('linganisha') || q.includes('compare') || q.includes('difference');
    if (isCompareQuery) {
        if (q.includes('wanyama') || q.includes('wildlife')) return 'COMPARISON_WILDLIFE';
        if (q.includes('ada') || q.includes('fee') || q.includes('gharama')) return 'COMPARISON_FEES';
        if (q.includes('kufika') || q.includes('nafikaje') || q.includes('directions')) return 'COMPARISON_DIRECTIONS';
        return 'COMPARISON';
    }

    if (currentEntitiesCount >= 2) {
        if (q.includes('wanyama') || q.includes('wildlife')) return 'COMPARISON_WILDLIFE';
        if (q.includes('ada') || q.includes('fee') || q.includes('gharama')) return 'COMPARISON_FEES';
        if (q.includes('kufika') || q.includes('nafikaje')) return 'COMPARISON_DIRECTIONS';
    }

    // 11. Investments
    if (q.includes('uwekezaji') || q.includes('invest') || q.includes('joint venture') || q.includes('lodge') || q.includes('tented camp') || (q.includes('fursa') && (q.includes('biashara') || q.includes('hifadhi') || q.includes('tawa')))) {
        return 'INVESTMENTS';
    }

    // 12. Location & Directions
    if (q.includes('wapi') || q.includes('ipo wapi') || q.includes('location') || q.includes('mahali')) {
        return 'LOCATION';
    }

    if (q.includes('kufika') || q.includes('nafikaje') || q.includes('directions') || q.includes('reach') || q.includes('usafiri') || q.includes('barabara') || q.includes('ndege') || q.includes('njia ya')) {
        return 'DIRECTIONS';
    }

    // 13. Fees / Tariffs
    if (q.includes('ada') || q.includes('tariff') || q.includes('fee') || q.includes('cost') || q.includes('bei') || q.includes('kiingilio') || q.includes('gharama') || q.includes('malipo') || q.includes('kuingia') || q.includes('nauli') || q.includes('tiketi') || q.includes('entry') || q.includes('ingia') || q.includes('ingili')) {
        return 'TARIFFS_FEES';
    }

    // 14. Permits
    if (q.includes('kibali') || q.includes('vibali') || q.includes('permit') || q.includes('leseni') || q.includes('portal')) {
        return 'PERMITS';
    }

    // 14.5 Hunting & Fishing
    if (q.includes('uwindaji') || q.includes('hunting') || q.includes('michezo') || q.includes('uvuvi') || q.includes('vitalu') || q.includes('fishing')) {
        return 'HUNTING';
    }

    // 14.6 Problem Animals, PAC & Poaching
    if (q.includes('pac') || q.includes('ujangili') || q.includes('fidia') || q.includes('wakali') || q.includes('waharibifu') || q.includes('migogoro') || q.includes('poaching')) {
        return 'PAC';
    }

    // 15. Wildlife / Animals (including specific species names in Swahili and English)
    if (
        q.includes('wanyama') || q.includes('wildlife') || q.includes('ndege') ||
        q.includes('simba') || q.includes('lion') ||
        q.includes('tembo') || q.includes('ndovu') || q.includes('elephant') ||
        q.includes('nyati') || q.includes('mbogo') || q.includes('buffalo') ||
        q.includes('chui') || q.includes('leopard') ||
        q.includes('kifaru') || q.includes('rhino') ||
        q.includes('twiga') || q.includes('giraffe') ||
        q.includes('pundamilia') || q.includes('zebra') ||
        q.includes('kiboko') || q.includes('hippo') ||
        q.includes('mamba') || q.includes('crocodile') ||
        q.includes('nyumbu') || q.includes('wildebeest') ||
        q.includes('swala') || q.includes('impala') || q.includes('gazelle') || q.includes('eland') || q.includes('pofu') ||
        q.includes('fisi') || q.includes('hyena') ||
        q.includes('mbwa mwitu') || q.includes('wild dog') ||
        q.includes('duma') || q.includes('cheetah') ||
        q.includes('tumbili') || q.includes('monkey') || q.includes('vervet') ||
        q.includes('chatu') || q.includes('python') ||
        q.includes('kobe') || q.includes('tortoise') ||
        q.includes('tai') || q.includes('eagle') || q.includes('marshall') || q.includes('martial') ||
        q.includes('broadbill') || q.includes('nightjar') || q.includes('sunbird') ||
        q.includes('sifa za') || q.includes('aina ya') || q.includes('mnyama') ||
        (q.includes('species') && !q.includes('reserve'))
    ) {
        return 'WILDLIFE';
    }

    // 16. Tourism / Safari / Services / Attractions
    if (q.includes('huduma') || q.includes('services')) return 'SERVICES';
    if (q.includes('vivutio') || q.includes('attractions')) return 'ATTRACTIONS';
    if (q.includes('utalii') || q.includes('safari') || q.includes('tourism') || q.includes('kitalii') || /\bshughuli\b/.test(q) || q.includes('wageni') || q.includes('visit') || q.includes('travel')) {
        return 'TOURISM';
    }

    // 17. Listing reserves
    if (
        q.includes('nitajie mapori') || q.includes('ni mapori gani') || q.includes('ina hifadhi zipi') || 
        q.includes('tawa ina mapori') || q.includes('hifadhi za tawa') || q.includes('mapori ya tawa') || 
        q.includes('mapori yatawa') || q.includes('mapori yanayosimamiwa') ||
        (q.includes('mapori') && (q.includes('yapi') || q.includes('gani') || q.includes('orodha') || q.includes('tawa'))) && !q.includes('ada') && !q.includes('vibali') && !q.includes('kufika') || 
        (q.includes('mapori') && q.includes('akiba') && !q.includes('ada') && !q.includes('vibali') && !q.includes('kufika')) ||
        q === 'mapori' || q === 'hifadhi' || q === 'mapori ya akiba'
    ) {
        return 'LISTING_RESERVES';
    }

    // 18. Contact
    if (q.includes('mawasiliano') || q.includes('contact') || q.includes('simu') || q.includes('email') || q.includes('anwani') || q.includes('ofisi')) {
        return 'CONTACT';
    }

    // 19. News / announcements
    if (q.includes('habari') || q.includes('news') || q.includes('tangazo') || q.includes('matukio') || q.includes('tukio')) {
        return 'NEWS';
    }



    // 21. ABOUT TAWA / IDENTITY OF TAWA
    if (
        q.includes('tawa ni nini') || q.includes('tawa ni kitu') || q.includes('tawa ni taasisi') ||
        q.includes('tawa inafanya') || q.includes('maana ya tawa') || q.includes('mamlaka ya tawa') ||
        q.includes('what is tawa') || q.includes('what does tawa') ||
        (q.includes('tawa') && (q.includes('nini') || q.includes('kitu') || q.includes('taasisi') || q.includes('about') || q.includes('kuhusu') || q.includes('dira') || q.includes('dhamira')))
    ) {
        return 'ABOUT_TAWA';
    }

    // 22. Organizations Comparison (TAWA vs TANAPA, NCAA, TFS, TAWIRI)
    if (
        q.includes('tanapa') || q.includes('ncaa') || q.includes('tfs') || q.includes('tawiri') ||
        q.includes('hifadhi za taifa') || q.includes('national park') || q.includes('national parks') ||
        q.includes('tawa na tanapa') || q.includes('tawa au tanapa') || q.includes('tawa na taasisi') ||
        q.includes('serengeti ni ya') || q.includes('kilimanjaro ni ya') || q.includes('ngorongoro ni ya')
    ) {
        return 'ORGANIZATIONS';
    }

    // 23. Specific reserve named → detail intent (excluding institutional acronyms)
    const detectedEntities = extractEntitiesFromQuery(query);
    const reserveEntities = detectedEntities.filter(e =>
        !['TAWA', 'TANAPA', 'MNRT', 'NCAA', 'TFS', 'TAWIRI'].includes(e)
    );
    if (reserveEntities.length === 1) {
        return 'DETAIL_RESERVE';
    } else if (reserveEntities.length >= 2) {
        return 'COMPARISON';
    }

    // 24. General About TAWA fallback
    if (q.includes('tawa') || q.includes('mamlaka') || q.includes('historia') || q.includes('kuhusu') || q.includes('about') || q.includes('dira') || q.includes('dhamira')) {
        return 'ABOUT_TAWA';
    }

    // 25. Explicit Category Request
    if (
        q === 'game reserves' || q === 'game reserve' || q === 'gr' || q.includes('game reserves') ||
        q === 'gca' || q === 'game controlled area' || q === 'game controlled areas' ||
        q === 'wma' || q === 'wildlife management area' || q === 'wildlife management areas' ||
        q === 'open areas' || q === 'open area' ||
        q === 'ramsar site' || q === 'ramsar' ||
        q === 'zoos' || q === 'zoo' || q.includes('bustani') || q.includes('snake park') || q.includes('wanyamapori binafsi') ||
        q === 'historical sites' || q === 'historical site' ||
        q === 'others' || q === 'mapori ya akiba'
    ) {
        return 'LISTING_CATEGORY';
    }

    return 'GENERAL';
}

// ─── Knowledge chunk & Index builder ────────────────────────────────────────
export interface KnowledgeChunk {
    id: string;
    title: string;
    category: string;
    content: string;
    url: string;
    keywords: string[];
}

const knowledgeIndex: KnowledgeChunk[] = [];

function buildKnowledgeIndex() {
    if (knowledgeIndex.length > 0) return;

    const info = chatbotKnowledge.system_info;

    // 1. Authoritative Reserves list (Batched conversational approach)
    
    const categorizedList = `
Makundi Makuu ya Hifadhi na Maeneo (Conservation Overview):
1. Game Reserves (GR)
2. Game Controlled Area (GCA)
3. Wildlife Management Area (WMA)
4. Open Areas
5. Ramsar Site
6. Zoos
7. Historical Sites
8. Others
`;

    knowledgeIndex.push({
        id: 'cat-all-reserves',
        title: 'Orodha ya Makundi ya Hifadhi (Conservation Overview)',
        category: 'Makundi',
        content: `TAWA inasimamia hifadhi mbalimbali nchini Tanzania, ambazo zimegawanywa katika makundi makuu (Categories) yafuatayo:
${categorizedList}
Ukihitaji kujua hifadhi zilizopo chini ya kundi lolote, tafadhali taja jina la kundi hilo (k.m. "Game Reserves" au "GCA").`,
        url: '/destinations',
        keywords: ['mapori yote', 'orodha ya mapori', 'nitajie', 'ni mapori gani', 'ina hifadhi zipi', 'ndio', 'ndiyo', 'yote', 'makundi', 'categories']
    });

    // 1b. Inject chunks for each specific category so if user says "Game Reserves" or "GCA", it can list them
    const categoriesToGroup = [
        { name: "Game Reserves (GR)", cat: "Game Reserve" },
        { name: "Game Controlled Area (GCA)", cat: "Game Controlled Area" },
        { name: "Wildlife Management Area (WMA)", cat: "WMA" },
        { name: "Ramsar Site", cat: "Ramsar Site" }
    ];

    categoriesToGroup.forEach(grp => {
        const items = destinations.filter(d => d.category === grp.cat).map(d => `- ${d.name}`).join('\n');
        knowledgeIndex.push({
            id: `cat-${grp.cat.replace(/\s+/g, '-').toLowerCase()}`,
            title: `Orodha ya ${grp.name}`,
            category: 'Makundi ya Hifadhi',
            content: `Hapa kuna orodha ya ${grp.name} chini ya TAWA:\n${items}`,
            url: '/conservation',
            keywords: [grp.cat.toLowerCase(), grp.name.toLowerCase(), 'orodha', 'list', 'hifadhi']
        });
    });

    // 2. Individual destinations
    destinations.forEach(dest => {
        const catLabel = dest.category || 'Game Reserve';
        knowledgeIndex.push({
            id: `dest-${dest.id}`,
            title: dest.name,
            category: catLabel,
            content: `${dest.name} (${catLabel}). Ukubwa na Eneo: ${dest.area}. Sifa kuu: ${dest.highlight}. Maelezo ya hifadhi: ${dest.description} ${dest.aboutContent || ''}. Vivutio na Wanyamapori: ${dest.attractions?.join(', ') || ''}. Shughuli za utalii: ${dest.tours?.join(', ') || ''}. Ukurasa: /destinations/${dest.id}`,
            url: `/destinations/${dest.id}`,
            keywords: [
                dest.name.toLowerCase(), dest.id.toLowerCase(),
                dest.name.toLowerCase().split(' ')[0],
                'hifadhi', 'reserve', 'game reserve', 'safari', 'wanyama', 'vivutio'
            ]
        });
    });

    // 3. General Tourism Chunk
    knowledgeIndex.push({
        id: 'sys-tourism',
        title: 'Utalii na Aina za Utalii katika TAWA',
        category: 'Utalii',
        content: `Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA) inatoa na kuratibu aina kuu tatu za utalii nchini Tanzania:
1. Utalii wa Picha (Non-Consumptive Tourism): Safari za magari ya kitalii (Game Drives), safari za kutembea kwa miguu msituni (Guided Walking Safaris), safari za boti na mitumbwi (Boat/Canoe Safaris), kutazama ndege (Bird Watching katika Important Bird Areas), utalii wa kupiga kambi (Camping Safaris & Tented Camps), na kutembelea bustani za wanyamapori binafsi (Private Zoos).
2. Utalii wa Uwindaji wa Kitalii (Consumptive Wildlife Tourism / Tourist Trophy Hunting): Uwindaji wa kitalii ulioratibiwa na kuwekewa viwango endelevu vya uhifadhi kulingana na sheria.
3. Utalii wa Kitamaduni na Ikolojia (Eco & Cultural Tourism): Eco-lodges na miradi ya kushirikisha jamii. Ukurasa wa Utalii: /plan-visit`,
        url: '/plan-visit',
        keywords: ['utalii', 'aina za utalii', 'shughuli za utalii', 'tourism', 'tourist', 'safari', 'activities', 'shughuli', 'kitalii', 'picha', 'uwindaji', 'trophy hunting', 'walking safari', 'camping', 'bird watching']
    });

    // 4. News
    newsData.forEach(news => {
        const cleanContent = news.content.replace(/<[^>]+>/g, ' ');
        knowledgeIndex.push({
            id: `news-${news.id}`,
            title: news.title,
            category: 'Habari na Matukio',
            content: `${news.title}. Tarehe: ${news.date}. ${news.excerpt}. ${cleanContent}`,
            url: `/news/${news.id}`,
            keywords: [news.title.toLowerCase(), news.category.toLowerCase(), 'habari', 'news', 'tangazo']
        });
    });

    // 5. Announcements
    announcementsData.forEach(ann => {
        const cleanContent = ann.content.replace(/<[^>]+>/g, ' ');
        knowledgeIndex.push({
            id: `ann-${ann.id}`,
            title: ann.title,
            category: 'Matangazo Rasmi',
            content: `${ann.title}. Tarehe: ${ann.date}. ${ann.excerpt}. ${cleanContent}`,
            url: `/media-centre/announcements/${ann.id}`,
            keywords: [ann.title.toLowerCase(), ann.category.toLowerCase(), 'tangazo', 'announcement']
        });
    });

    // 6. Private Zoos
    privateZoosData.forEach(zone => {
        const zooList = zone.zoos.map(z => `${z.name} (${z.location}, Simu: ${z.contact || 'N/A'})`).join('; ');
        knowledgeIndex.push({
            id: `zoo-${zone.zoneName}`,
            title: `Bustani za Wanyamapori - ${zone.zoneName}`,
            category: 'Zoo / Bustani',
            content: `Bustani za wanyamapori (Private Zoos) katika ${zone.zoneName}: ${zooList}.`,
            url: '/conservation/zoos/private',
            keywords: ['zoo', 'zoos', 'bustani', 'wanyamapori binafsi', zone.zoneName.toLowerCase()]
        });
    });

    // 7. About TAWA & Institutional Distinction
    knowledgeIndex.push({
        id: 'sys-about',
        title: 'Kuhusu TAWA na Tofauti kati ya TAWA, TANAPA na NCAA',
        category: 'Kuhusu TAWA',
        content: `Tanzania Wildlife Management Authority (TAWA) – Mamlaka ya Usimamizi wa Wanyamapori Tanzania ni Mamlaka ya Umma iliyoanzishwa mwaka 2014 chini ya Sheria ya Hifadhi ya Wanyamapori (Sura ya 283) chini ya Wizara ya Maliasili na Utalii (MNRT). Historia: ${info.history}. Dira: ${info.vision}. Dhamira: ${info.mission}.

Tofauti Kati ya TAWA, TANAPA, na Ngorongoro (NCAA):
- TAWA (Mamlaka ya Usimamizi wa Wanyamapori Tanzania): Inasimamia Mapori ya Akiba (Game Reserves), Maeneo Tengefu (Game Controlled Areas), Maeneo ya Usimamizi wa Wanyamapori ya Jamii (WMAs), shoroba za wanyamapori, bustani za wanyamapori binafsi (private zoos), uwindaji wa kitalii (trophy hunting), na utalii wa picha katika mapori ya akiba.
- TANAPA (Hifadhi za Taifa Tanzania): Inasimamia Hifadhi za Taifa (National Parks) pekee kama vile Serengeti, Kilimanjaro, Ruaha, Mikumi, Tarangire, na Nyerere National Park ambazo zinalenga utalii wa picha pekee (non-consumptive tourism).
- NCAA (Mamlaka ya Hifadhi ya Ngorongoro): Inasimamia Eneo la Hifadhi la Ngorongoro pekee, ambalo ni eneo la pekee linaloruhusu matumizi mseto ya ardhi (wamasai, mifugo, na wanyamapori kuishi pamoja).`,
        url: '/about',
        keywords: ['tawa', 'tawa ni nini', 'kuhusu tawa', 'about tawa', 'dira', 'vision', 'dhamira', 'mission', 'history', 'mamlaka', '2014', 'tanapa', 'ngorongoro', 'ncaa', 'tofauti']
    });

    // 8. Contact
    knowledgeIndex.push({
        id: 'sys-contact',
        title: 'Mawasiliano ya TAWA',
        category: 'Mawasiliano',
        content: `Makao Makuu: ${info.contact.headquarters}. Anwani: ${info.contact.address}. Simu: ${info.contact.phone}. Nambari ya Dharura bila Malipo (Toll-Free): 0800 750 440. Barua pepe: ${info.contact.email}. Tovuti: ${info.contact.website}.`,
        url: '/contact',
        keywords: ['contact', 'mawasiliano', 'simu', 'phone', 'toll free', '0800750440', 'dharura', 'email', 'barua pepe', 'anwani', 'makao makuu', 'morogoro']
    });

    // 9. Tariffs
    knowledgeIndex.push({
        id: 'sys-tariffs',
        title: 'Ada za Kuingia Hifadhini (Tariffs)',
        category: 'Ada na Tariffs',
        content: `Ada za kuingia mapori ya akiba ya TAWA zinaweza kukokotolewa kwenye ukurasa rasmi wa ada. Ada hutofautiana kulingana na aina ya hifadhi, shughuli, umri wa mgeni, na uraia. Watoto chini ya miaka 5 hawalipi ada. Ukurasa wa Ada: /tariffs`,
        url: '/tariffs',
        keywords: ['ada', 'fee', 'fees', 'tariff', 'tariffs', 'bei', 'cost', 'kiingilio', 'gharama', 'entry fee', 'malipo']
    });

    // 10. Permits
    knowledgeIndex.push({
        id: 'sys-permits',
        title: 'Vibali na Leseni (Permits)',
        category: 'Vibali',
        content: `Vibali vya utalii, uwindaji wa kitalii, na kupiga picha/filamu vinatolewa kupitia mfumo rasmi wa ${info.e_services.portal}. ${info.e_services.usage}. Ukurasa: /permits`,
        url: '/permits',
        keywords: ['kibali', 'permit', 'permits', 'leseni', 'license', 'portal', 'mnrt', 'uwindaji', 'picha', 'filamu']
    });

    // 11. Investments
    knowledgeIndex.push({
        id: 'sys-investments',
        title: 'Fursa za Uwekezaji katika Hifadhi za TAWA',
        category: 'Uwekezaji',
        content: `TAWA inakaribisha wawekezaji katika maeneo ya hifadhi. Fursa: ${info.investments.opportunities.join(', ')}. Maombi yanatumwa Makao Makuu Morogoro. Ukurasa: /investments`,
        url: '/investments',
        keywords: ['uwekezaji', 'investment', 'invest', 'fursa', 'biashara', 'hotel', 'lodge', 'tented camp', 'joint venture']
    });

    // 12. Directions
    const reachList = info.how_to_reach.map(r => `${r.destination}: ${r.directions}`).join('; ');
    knowledgeIndex.push({
        id: 'sys-directions',
        title: 'Jinsi ya Kufika Hifadhini',
        category: 'Usafiri',
        content: `Jinsi ya kufika mapori ya TAWA: ${reachList}. Mapori mengi yanafikika kwa barabara kutoka Dar es Salaam, Morogoro, au Arusha, pamoja na viwanja vya ndege vya ndani. Ukurasa: /plan-visit`,
        url: '/plan-visit',
        keywords: ['kufika', 'jinsi ya kufika', 'usafiri', 'directions', 'reach', 'barabara', 'ndege', 'airstrip', 'nafikaje']
    });

    // 13. Conservation Organizations (TAWA vs TANAPA vs NCAA vs TFS vs TAWIRI)
    if (info.other_organizations) {
        const orgs = info.other_organizations;
        knowledgeIndex.push({
            id: 'sys-organizations',
            title: orgs.title,
            category: 'Taasisi za Hifadhi',
            content: `${orgs.title}:\n- ${orgs.tawa}\n- ${orgs.tanapa}\n- ${orgs.ncaa}\n- ${orgs.tfs}\n- ${orgs.tawiri}`,
            url: '/about',
            keywords: ['tanapa', 'ncaa', 'tfs', 'tawiri', 'hifadhi za taifa', 'national parks', 'national park', 'tofauti ya tawa na tanapa', 'serengeti', 'kilimanjaro', 'ngorongoro']
        });
    }

    // 14. Wildlife Species – General index chunk
    const wildlifeData = (chatbotKnowledge as any).wildlife_species as Array<{
        id: string; name_en: string; name_sw: string; scientific: string; category: string;
        description_sw: string; description_en: string; habitat: string;
        conservation_status: string; reserves: string[];
    }>;

    if (wildlifeData && wildlifeData.length > 0) {
        // 14a. General overview chunk (all species listed)
        const speciesList = wildlifeData.map(sp =>
            `- **${sp.name_sw} (${sp.name_en})** — *${sp.scientific}* | Kategoria: ${sp.category} | Makazi: ${sp.habitat} | Hali ya Uhifadhi: ${sp.conservation_status} | Mapori: ${sp.reserves.join(', ')}`
        ).join('\n');

        knowledgeIndex.push({
            id: 'sys-wildlife',
            title: 'Wanyamapori na Ndege katika Hifadhi za TAWA',
            category: 'Wanyamapori',
            content: `Hifadhi za TAWA zinabeba aina mbalimbali za wanyamapori na ndege. Orodha ya wanyama wanaopatikana:\n\n${speciesList}`,
            url: '/wildlife',
            keywords: [
                'wanyamapori', 'wildlife', 'wanyama', 'ndege', 'aina za wanyama', 'animals', 'species',
                'simba', 'lion', 'tembo', 'elephant', 'ndovu', 'nyati', 'buffalo', 'chui', 'leopard',
                'kifaru', 'rhino', 'twiga', 'giraffe', 'pundamilia', 'zebra', 'kiboko', 'hippo',
                'mamba', 'crocodile', 'nyumbu', 'wildebeest', 'swala', 'impala', 'pofu', 'eland',
                'fisi', 'hyena', 'mbwa mwitu', 'wild dog', 'duma', 'cheetah', 'tumbili', 'monkey',
                'chatu', 'python', 'kobe', 'tortoise', 'tai', 'eagle', 'broadbill', 'nightjar', 'sunbird'
            ]
        });

        // 14b. Per-species detailed chunks
        wildlifeData.forEach(sp => {
            knowledgeIndex.push({
                id: `wildlife-${sp.id}`,
                title: `${sp.name_sw} (${sp.name_en})`,
                category: sp.category,
                content: `**${sp.name_sw} / ${sp.name_en}** (*${sp.scientific}*)\nKategoria: ${sp.category}\nMaelezo (Kiswahili): ${sp.description_sw}\nDescription (English): ${sp.description_en}\nMakazi/Habitat: ${sp.habitat}\nHali ya Uhifadhi/Conservation Status: ${sp.conservation_status}\nMapori yanayopatikana/Found in reserves: ${sp.reserves.join(', ')}`,
                url: '/wildlife',
                keywords: [
                    sp.id, sp.name_sw.toLowerCase(), sp.name_en.toLowerCase(),
                    sp.scientific.toLowerCase(), sp.category.toLowerCase(),
                    'wanyama', 'wildlife', 'sifa', 'maelezo', 'makazi'
                ]
            });
        });
    }

    // 15. FAQs (Hunting, PAC, Tourism, General)
    const faqs = (chatbotKnowledge as any).faqs;
    if (faqs) {
        Object.keys(faqs).forEach(category => {
            const qaList = faqs[category] as Array<{ q: string; a: string }>;
            const contentLines = qaList.map(qa => `Swali: ${qa.q}\nJibu: ${qa.a}`).join('\n\n');
            knowledgeIndex.push({
                id: `faq-${category}`,
                title: `Maswali na Majibu kuhusu ${category.replace('_', ' ')}`,
                category: 'Maswali ya Mara kwa Mara',
                content: contentLines,
                url: '/about',
                keywords: [category, category.replace('_', ' '), 'maswali', 'majibu', 'faq']
            });
        });
    }
}

// ─── Dynamic Reserve Helpers ─────────────────────────────────────────────────
export function getReservesListFromSite() {
    return destinations
        .filter(d => !d.category || d.category.toLowerCase().includes('reserve') || d.category.toLowerCase().includes('game'))
        .map(d => ({
            id: d.id,
            name: d.name,
            category: d.category || 'Game Reserve',
            area: d.area,
            highlight: d.highlight,
            url: `/destinations/${d.id}`
        }));
}

export function compareReserves(entities: string[]) {
    return destinations.filter(d => entities.some(e => e.toLowerCase() === d.name.toLowerCase() || d.name.toLowerCase().includes(e.toLowerCase())));
}

export function destSwahiliName(name: string): string {
    if (name.toLowerCase().includes('reserve')) {
        return `Pori la Akiba la ${name.replace(/game reserve/i, '').replace(/reserve/i, '').trim()} (${name})`;
    }
    return name;
}

// ─── Intent Relevance Gate Evaluator ─────────────────────────────────────────
export function evaluateIntentRelevance(
    intent: UserIntentType,
    context: string,
    effectiveEntities: string[],
    rawQuery: string = ''
): { isRelevant: boolean; missingTopic?: string } {
    if (!context || context.trim().length === 0) {
        return { isRelevant: false };
    }

    const lowerContext = context.toLowerCase();

    // 1. STRICT INTENT RELEVANCE
    if (intent === 'WILDLIFE' || intent === 'COMPARISON_WILDLIFE') {
        const hasSpecificAnimals = ['simba', 'tembo', 'twiga', 'chui', 'ndege', 'nyati', 'fisi', 'mbwa mwitu', 'pundamilia', 'swala', 'kiboko', 'mamba', 'rhino', 'leopard', 'lion', 'elephant', 'vervet', 'monkey', 'broadbill', 'nightjar', 'sunbird'].some(w => lowerContext.includes(w));
        if (!hasSpecificAnimals && !lowerContext.includes('vivutio na wanyamapori:')) {
            return { isRelevant: false, missingTopic: 'wanyamapori mahususi' };
        }
    }

    if (intent === 'DIRECTIONS' || intent === 'LOCATION' || intent === 'COMPARISON_DIRECTIONS') {
        const hasLocationInfo = ['barabara', 'ndege', 'kufika', 'usafiri', 'directions', 'airstrip', 'dar es salaam', 'ubungo', 'kinondoni', 'morogoro', 'arusha', 'location', 'wilaya', 'km', 'kilometres'].some(w => lowerContext.includes(w));
        if (!hasLocationInfo) {
            return { isRelevant: false, missingTopic: 'jinsi ya kufika na eneo' };
        }
    }

    if (intent === 'TARIFFS_FEES' || intent === 'COMPARISON_FEES') {
        const hasFeeInfo = ['ada', 'tariff', 'tariffs', 'fee', 'fees', 'kiingilio', 'gharama', 'tzs', 'usd', 'dola', 'malipo'].some(w => lowerContext.includes(w));
        if (!hasFeeInfo) {
            return { isRelevant: false, missingTopic: 'ada za kuingia' };
        }
    }

    // 2. QUERY TOPIC TOKEN SOURCE-EVIDENCE GATE
    if (rawQuery.trim().length > 0) {
        const stopWords = new Set([
            'kuna', 'ngapi', 'katika', 'kuhusu', 'kwenye', 'gani', 'yapi', 'zipi', 'nini', 'vipi', 'wapi',
            'mambo', 'habari', 'tafadhali', 'naomba', 'niambie', 'nieleze', 'kwa', 'cha', 'vya', 'ya',
            'wa', 'la', 'za', 'na', 'au', 'ni', 'siku', 'sasa', 'hapa', 'hapo', 'huko', 'hii', 'hiyo',
            'game', 'reserve', 'hifadhi', 'pori', 'mapori', 'tawa', 'mamlaka', 'tanzania',
            'pande', 'selous', 'maswa', 'moyowosi', 'ikorongo', 'grumeti', 'lukwati', 'piti', 'rungwa',
            'kizigo', 'muhesi', 'ugalla', 'swahiba', 'kiasi', 'bei', 'nafikaje', 'nitafikaje', 'inapatikana',
            'yanapatikana', 'kufika', 'usafiri', 'njia'
        ]);

        const pipeline = processInputPipeline(rawQuery);
        const queryTokens = pipeline.normalizedQuery.split(/\s+/).filter(t => t.length >= 4 && !stopWords.has(t));

        // If user asked specific topic words (e.g. "helikopta", "hotel", "vip") and NONE match the context
        if (queryTokens.length > 0) {
            const hasMatch = queryTokens.some(t => lowerContext.includes(t));
            if (!hasMatch) {
                return { isRelevant: false, missingTopic: queryTokens.join(', ') };
            }
        }
    }

    return { isRelevant: true };
}

// ─── Source Attribution Tag (for Gemini grounding) ───────────────────────────
function tagSource(chunk: KnowledgeChunk): string {
    return `[SOURCE: ${chunk.title} - ${chunk.url}]\n${chunk.content}`;
}

// ─── Intent-Driven Targeted Retrieval Engine ─────────────────────────────────
export async function searchWebsiteContent(
    query: string,
    intent?: UserIntentType,
    effectiveEntities: string[] = []
): Promise<{ context: string; matchedLinks: { title: string; url: string }[] }> {
    buildKnowledgeIndex();

    const pipeline = processInputPipeline(query);
    const effectiveIntent = intent || classifyUserIntent(query, effectiveEntities.length);

    // Rule: Direct Intent Mapping
    const directMap: Partial<Record<UserIntentType, string>> = {
        LISTING_RESERVES: 'cat-all-reserves',
        INVESTMENTS: 'sys-investments',
        TARIFFS_FEES: 'sys-tariffs',
        PERMITS: 'sys-permits',
        DIRECTIONS: 'sys-directions',
        TOURISM: 'sys-tourism',
        CONTACT: 'sys-contact',
        LOCATION: 'sys-contact',
        ABOUT_TAWA: 'sys-about',
        ORGANIZATIONS: 'sys-organizations',
        WILDLIFE: 'sys-wildlife',
        COMPARISON_WILDLIFE: 'sys-wildlife',
        HUNTING: 'faq-hunting_rules',
        PAC: 'faq-problem_animals',
    };

    let baseContext = '';
    let baseLinks: { title: string; url: string }[] = [];

    // If query is a general topic (effectiveEntities is empty), return ONLY sys-topic chunk!
    if (effectiveEntities.length === 0 && effectiveIntent in directMap) {
        const chunkId = directMap[effectiveIntent as keyof typeof directMap]!;
        const mainChunk = knowledgeIndex.find(k => k.id === chunkId);
        if (mainChunk) {
            baseContext = tagSource(mainChunk);
            baseLinks = [{ title: mainChunk.title, url: mainChunk.url }];
        }
    } else {
        // Collect chunks for effective entities
        const entityChunks: KnowledgeChunk[] = [];
        effectiveEntities.forEach(ent => {
            const chunk = knowledgeIndex.find(k => k.id.startsWith('dest-') && k.content.toLowerCase().includes(ent.toLowerCase()));
            if (chunk && !entityChunks.some(c => c.id === chunk.id)) {
                entityChunks.push(chunk);
            }
        });

        if (effectiveIntent in directMap) {
            const chunkId = directMap[effectiveIntent as keyof typeof directMap]!;
            const mainChunk = knowledgeIndex.find(k => k.id === chunkId);
            const chunks: KnowledgeChunk[] = [];
            entityChunks.forEach(ec => { if (!chunks.some(c => c.id === ec.id)) chunks.push(ec); });
            if (mainChunk && !chunks.some(c => c.id === mainChunk.id)) chunks.push(mainChunk);
            baseContext = chunks.map(c => tagSource(c)).join('\n\n');
            baseLinks = chunks.map(c => ({ title: c.title, url: c.url }));
        } else if (entityChunks.length > 0) {
            baseContext = entityChunks.map(c => tagSource(c)).join('\n\n');
            baseLinks = entityChunks.map(c => ({ title: c.title, url: c.url }));
        } else {
            // General scoring fallback
            const queryTokens = pipeline.normalizedQuery.split(/\s+/).filter(w => w.length > 2);
            const scored = knowledgeIndex.map(item => {
                let score = 0;
                if (pipeline.normalizedQuery.includes(item.title.toLowerCase())) score += 30;
                item.keywords.forEach(kw => { if (pipeline.normalizedQuery.includes(kw)) score += 15; });
                queryTokens.forEach(token => { if (item.content.toLowerCase().includes(token)) score += 3; });
                return { item, score };
            });

            const matches = scored.filter(s => s.score > 5).sort((a, b) => b.score - a.score).slice(0, 3);
            if (matches.length > 0) {
                baseContext = matches.map(m => tagSource(m.item)).join('\n\n');
                baseLinks = matches.map(m => ({ title: m.item.title, url: m.item.url }));
            }
        }
    }

    // ─── Fetch Dynamic Data from Backend ───────────────────────────────────
    try {
        const res = await fetch(`https://press.tawa.go.tz/api/search?q=${encodeURIComponent(query)}`);
        if (res.ok) {
            const data = await res.json();
            let dynamicContext = '';
            
            const stripHtml = (html: string) => html ? html.replace(/<[^>]*>?/gm, ' ') : '';
            
            if (data.news && data.news.length > 0) {
                dynamicContext += `\n\n[LATEST NEWS FOR ASSISTANT REFERENCE]:\n`;
                data.news.forEach((n: any) => {
                    const cleanContent = stripHtml(n.content || '').substring(0, 250);
                    dynamicContext += `- ${n.title}: ${cleanContent}...\n`;
                });
            }
            if (data.publications && data.publications.length > 0) {
                dynamicContext += `\n\n[PUBLICATIONS FOR ASSISTANT REFERENCE]:\n`;
                data.publications.forEach((p: any) => {
                    dynamicContext += `- ${p.title} (${p.category}): ${stripHtml(p.description || '')}\n`;
                });
            }
            if (data.destinations && data.destinations.length > 0) {
                dynamicContext += `\n\n[DESTINATIONS FOR ASSISTANT REFERENCE]:\n`;
                data.destinations.forEach((d: any) => {
                    if (!baseContext.includes(d.name)) {
                        dynamicContext += `- ${d.name}: ${stripHtml(d.description || '')}\n`;
                    }
                });
            }
            if (dynamicContext.trim().length > 0) {
                baseContext += `\n\n[DYNAMIC BACKEND UPDATES - DO NOT MENTION THIS HEADER IN REPLY]\n` + dynamicContext;
            }
        }
    } catch (err) {
        console.warn('Backend search fetch failed', err);
    }

    return {
        context: baseContext,
        matchedLinks: baseLinks
    };
}
