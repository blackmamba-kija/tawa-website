import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calculator, Users, Calendar, Globe2, RefreshCcw, Info,
    ArrowRight, TrendingUp, Shield, Check, Tent, Footprints,
    BadgeDollarSign, Search, MapPin, X, ChevronDown
} from 'lucide-react';
import { destinations } from '../data/destinations';
import { api } from '../api';

/* ─── Types ─────────────────────────────────────────────── */
interface CalculationResult {
    totalUSD: number;
    totalTZS: number;
    breakdown: { label: string; amount: number; currency: 'USD' | 'TZS'; qty: string }[];
    hasVehicle: boolean;
}

interface DestinationOption {
    id: string;
    name: string;
    category: string;
    area: string;
}

/* ─── Constants ─────────────────────────────────────────── */
const SEARCH_OPTIONS: DestinationOption[] = [
    { id: 'all', name: 'Any Protected Area', category: 'General', area: 'Standard Rates' },
    ...destinations.map(d => ({ id: d.id, name: d.name, category: d.category, area: d.area })),
];

// Category colour pills
const CAT_COLORS: Record<string, string> = {
    'Game Reserve':       'bg-safari-green/10 text-safari-green',
    'Game Controlled Area': 'bg-orange-500/10 text-orange-600',
    'WMA':                'bg-blue-500/10 text-blue-600',
    'Ramsar Site':        'bg-teal-500/10 text-teal-600',
    'Government Zoo':     'bg-purple-500/10 text-purple-600',
    'Private Zoo':        'bg-pink-500/10 text-pink-600',
    'Historical Site':    'bg-amber-500/10 text-amber-700',
    'Others':             'bg-slate-500/10 text-slate-600',
    'General':            'bg-safari-gold/10 text-safari-gold',
};

// Fee multipliers per protected area type (relative to base rate)
const TYPE_MULTIPLIER: Record<string, number> = {
    'Game Reserve':         1.0,
    'Game Controlled Area': 0.8,
    'WMA':                  0.7,
    'Ramsar Site':          0.9,
    'Government Zoo':       0.5,
    'Private Zoo':          0.6,
    'Historical Site':      0.6,
    'Others':               0.7,
    'General':              1.0,
};

const RATES: Record<string, Record<string, Record<string, number>>> = {
    entry: {
        citizen:      { adult: 2360,  child: 1180 },
        eac:          { adult: 11.8,  child: 5.9  },
        non_resident: { adult: 23.6,  child: 11.8 },
    },
    camping: {
        citizen:      { adult: 5900,  child: 2360 },
        eac:          { adult: 35.4,  child: 17.7 },
        non_resident: { adult: 35.4,  child: 17.7 },
    },
    walking: {
        citizen:      { adult: 11800, child: 5900 },
        eac:          { adult: 23.6,  child: 11.8 },
        non_resident: { adult: 23.6,  child: 11.8 },
    },
};

const USD_TO_TZS = 2650; // Current average rate for estimates

const ACTIVITY_META = [
    { id: 'entry',   label: 'Park Entry',    Icon: BadgeDollarSign, desc: 'Conservation fee per person/day', perDay: true },
    { id: 'camping', label: 'Camping',        Icon: Tent,            desc: 'Camping fee per person/night',   perDay: true },
    { id: 'walking', label: 'Walking Safari', Icon: Footprints,      desc: 'One-time guided walk fee',       perDay: false },
];

const VEHICLE_TYPES = [
    { id: 'none',   label: 'No Vehicle',    desc: 'Coming via TAWA transfer or walking' },
    { id: 'small',  label: 'Light Vehicle', desc: 'Saloon, SUV, or Pickup (<2t)' },
    { id: 'medium', label: 'Safari Truck',  desc: 'Converted 4x4 or Minibus (2t-7t)' },
    { id: 'heavy',  label: 'Heavy Bus',     desc: 'Large Tour Bus (>7t)' },
];

const VEHICLE_RATES: Record<string, Record<string, number>> = {
    small:  { local: 11800, foreign: 47.2 },
    medium: { local: 23600, foreign: 118.0 },
    heavy:  { local: 59000, foreign: 236.0 },
};

type Nationality = 'citizen' | 'eac' | 'non_resident';
type AgeGroup    = 'adult' | 'child';

/* ─── Protected Area Search Box ─────────────────────────── */
function AreaSearchBox({
    selected, onSelect
}: {
    selected: DestinationOption;
    onSelect: (d: DestinationOption) => void;
}) {
    const [query,  setQuery]  = useState('');
    const [open,   setOpen]   = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Close on outside click
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const filtered = SEARCH_OPTIONS.filter(d =>
        query.length === 0 ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.category.toLowerCase().includes(query.toLowerCase())
    );

    const grouped: Record<string, DestinationOption[]> = {};
    filtered.forEach(d => {
        if (!grouped[d.category]) grouped[d.category] = [];
        grouped[d.category].push(d);
    });

    return (
        <div ref={ref} className="relative">
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen(prev => !prev)}
                className="w-full flex items-center gap-3 bg-muted rounded-xl px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-safari-green transition-all border-none"
            >
                <MapPin className="w-4 h-4 text-safari-green shrink-0" />
                <div className="flex-1 min-w-0">
                    <p className="font-black text-sm text-foreground truncate">{selected.name}</p>
                    <p className="text-[10px] text-muted-foreground">{selected.category}</p>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 right-0 mt-2 z-[150] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
                    >
                        {/* Search input */}
                        <div className="p-3 border-b border-border">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    autoFocus
                                    placeholder="Search protected area…"
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    className="w-full pl-9 pr-8 py-2 bg-muted rounded-lg text-sm focus:outline-none border-none"
                                />
                                {query && (
                                    <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                        <X className="w-3.5 h-3.5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* List */}
                        <div className="max-h-64 overflow-y-auto py-1">
                            {Object.entries(grouped).map(([cat, items]) => (
                                <div key={cat}>
                                    <p className="px-4 py-1.5 text-[9px] font-black uppercase tracking-widest text-muted-foreground/60 sticky top-0 bg-card z-10">
                                        {cat}
                                    </p>
                                    {items.map((d, dIdx) => (
                                        <button
                                            key={d.id}
                                            type="button"
                                            onClick={() => { onSelect(d); setOpen(false); setQuery(''); }}
                                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-muted transition-colors ${selected.id === d.id ? 'bg-safari-green/5' : ''}`}
                                        >
                                            <span className="text-[10px] font-bold text-safari-green shrink-0 min-w-[16px]">{dIdx + 1}.</span>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-xs font-bold truncate ${selected.id === d.id ? 'text-safari-green' : 'text-foreground'}`}>
                                                    {d.name}
                                                </p>
                                                <p className="text-[9px] text-muted-foreground">{d.area}</p>
                                            </div>
                                            {selected.id === d.id && <Check className="w-3.5 h-3.5 text-safari-green shrink-0" />}
                                        </button>
                                    ))}
                                </div>
                            ))}
                            {filtered.length === 0 && (
                                <p className="text-center py-6 text-sm text-muted-foreground">No protected areas found</p>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ─── Helper sub-components ─────────────────────────────── */
function FieldLabel({ icon, label }: { icon: React.ReactNode; label: string }) {
    return (
        <label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground">
            {icon} {label}
        </label>
    );
}

function NumberInput({ value, min, suffix, onChange }: {
    value: number; min: number; suffix: string; onChange: (v: number) => void;
}) {
    return (
        <div className="relative">
            <input
                type="number"
                min={min}
                value={value}
                onChange={e => onChange(Math.max(min, parseInt(e.target.value) || min))}
                className="w-full bg-muted rounded-xl py-3 pl-4 pr-16 font-black text-lg focus:outline-none focus:ring-2 focus:ring-safari-green transition-all border-none"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-muted-foreground uppercase pointer-events-none">
                {suffix}
            </span>
        </div>
    );
}

/* ─── Main Component ─────────────────────────────────────── */
export default function FeeCalculator() {
    const [nationality,    setNationality]    = useState<Nationality>('non_resident');
    const [ageGroup,       setAgeGroup]       = useState<AgeGroup>('adult');
    const [duration,       setDuration]       = useState(2);
    const [guests,         setGuests]         = useState(2);
    const [activities,     setActivities]     = useState<string[]>(['entry']);
    const [vehicleType,    setVehicleType]    = useState('none');
    const [selectedArea,   setSelectedArea]   = useState<DestinationOption>(SEARCH_OPTIONS[0]);
    const [result,         setResult]         = useState<CalculationResult | null>(null);
    const [calculating,    setCalculating]    = useState(false);

    // Dynamic rates loaded from backend CMS
    const [dynamicRates, setDynamicRates] = useState(RATES);
    const [dynamicVehicleRates, setDynamicVehicleRates] = useState(VEHICLE_RATES);
    const [dynamicUsdRate, setDynamicUsdRate] = useState(USD_TO_TZS);

    useEffect(() => {
        api.getCalculatorRates()
            .then(res => {
                if (res.data) {
                    if (res.data.rates) setDynamicRates(res.data.rates);
                    if (res.data.vehicle_rates) setDynamicVehicleRates(res.data.vehicle_rates);
                    if (res.data.usd_to_tzs) setDynamicUsdRate(Number(res.data.usd_to_tzs));
                }
            })
            .catch(err => {
                console.warn("Using default fee calculator rates:", err);
            });
    }, []);

    const isCitizen = nationality === 'citizen';

    const resetResult = () => setResult(null);

    const toggleActivity = (id: string) => {
        if (id === 'entry') return;
        setActivities(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
        resetResult();
    };

    const calculate = () => {
        setCalculating(true);
        const multiplier = TYPE_MULTIPLIER[selectedArea.category] ?? 1.0;

        setTimeout(() => {
            const breakdown: CalculationResult['breakdown'] = [];
            let usd = 0, tzs = 0;

            // ① Humanity Fees
            for (const actId of activities) {
                const meta = ACTIVITY_META.find(a => a.id === actId)!;
                const actRates = dynamicRates[actId] ?? RATES[actId];
                const natRates = actRates?.[nationality] ?? RATES[actId][nationality];
                const baseRate = natRates?.[ageGroup] ?? RATES[actId][nationality][ageGroup];
                const rate = baseRate * multiplier;
                const qty = meta.perDay ? guests * duration : guests;
                const amt = rate * qty;
                const currency: 'USD' | 'TZS' = isCitizen ? 'TZS' : 'USD';
                const qtyLabel = meta.perDay
                    ? `${guests} pax × ${duration} day${duration > 1 ? 's' : ''}`
                    : `${guests} pax × 1 trip`;

                breakdown.push({ label: meta.label, amount: amt, currency, qty: qtyLabel });
                if (currency === 'TZS') tzs += amt; else usd += amt;
            }

            // ② Vehicle Fees
            if (vehicleType !== 'none') {
                const isForeignReg = nationality !== 'citizen';
                const vRates = dynamicVehicleRates[vehicleType] ?? VEHICLE_RATES[vehicleType];
                const baseRate = vRates?.[isForeignReg ? 'foreign' : 'local'] ?? VEHICLE_RATES[vehicleType][isForeignReg ? 'foreign' : 'local'];
                const currency = isForeignReg ? 'USD' : 'TZS';
                
                breakdown.push({ 
                    label: `Vehicle Entry (${VEHICLE_TYPES.find(v => v.id === vehicleType)?.label})`, 
                    amount: baseRate, 
                    currency: currency as 'USD' | 'TZS', 
                    qty: '1 vehicle × 1 entry' 
                });
                
                if (currency === 'TZS') tzs += baseRate; else usd += baseRate;
            }

            // ③ Currency Conversion (for convenience)
            if (isCitizen) {
                usd = tzs / (dynamicUsdRate || USD_TO_TZS);
            } else {
                tzs = usd * (dynamicUsdRate || USD_TO_TZS);
            }

            setResult({ totalUSD: usd, totalTZS: tzs, breakdown, hasVehicle: vehicleType !== 'none' });
            setCalculating(false);
        }, 700);
    };

    const handleReset = () => {
        setNationality('non_resident');
        setAgeGroup('adult');
        setDuration(2);
        setGuests(2);
        setActivities(['entry']);
        setVehicleType('none');
        setSelectedArea(SEARCH_OPTIONS[0]);
        setResult(null);
    };

    const fmtUSD = (n: number) => `$${n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    const fmtTZS = (n: number) => `TZS ${n.toLocaleString()}`;

    const catColor = CAT_COLORS[selectedArea.category] ?? 'bg-muted text-muted-foreground';

    return (
        <section className="py-16 md:py-24 relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 bg-safari-green/8 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-safari-gold/6 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4" />
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Section Header */}
                <div className="text-center mb-12 md:mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-safari-green/10 border border-safari-green/20 text-safari-green text-[11px] font-black uppercase tracking-[0.25em] mb-5"
                    >
                        <Calculator className="w-4 h-4" /> Interactive Tool
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.08 }}
                        className="text-3xl sm:text-4xl md:text-6xl font-black text-foreground uppercase tracking-tighter font-montserrat mb-4"
                    >
                        Visit Fee <span className="text-safari-gold italic">Calculator</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.16 }}
                        className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto"
                    >
                        Select your destination, configure your group, and get an instant fee estimate for any TAWA-managed protected area.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                    {/* ─── FORM PANEL ─────────────────────────── */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-7 bg-card border border-border shadow-xl rounded-[2rem] overflow-hidden"
                    >
                        <div className="p-6 sm:p-10 space-y-8 md:space-y-10">

                            {/* ① Protected Area Search */}
                            <div className="space-y-3">
                                <FieldLabel icon={<MapPin className="w-4 h-4" />} label="Protected Area" />
                                <AreaSearchBox selected={selectedArea} onSelect={d => { setSelectedArea(d); resetResult(); }} />
                                {selectedArea.id !== 'all' && (
                                    <div className="flex items-center gap-2 pt-1">
                                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${catColor}`}>
                                            {selectedArea.category}
                                        </span>
                                        <span className="text-[10px] text-muted-foreground">{selectedArea.area}</span>
                                        {TYPE_MULTIPLIER[selectedArea.category] !== 1.0 && (
                                            <span className="text-[9px] text-safari-gold font-black uppercase">
                                                {Math.round(TYPE_MULTIPLIER[selectedArea.category] * 100)}% of standard rate
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* ② Nationality */}
                            <div className="space-y-3">
                                <FieldLabel icon={<Globe2 className="w-4 h-4" />} label="Visitor Category" />
                                <div className="grid grid-cols-1 xs:grid-cols-3 gap-3">
                                    {([
                                        { id: 'citizen',      label: 'Tanzanian',    sub: 'Citizen' },
                                        { id: 'eac',          label: 'EAC Member',   sub: 'Resident' },
                                        { id: 'non_resident', label: 'International', sub: 'Visitor' },
                                    ] as { id: Nationality; label: string; sub: string }[]).map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => { setNationality(opt.id); resetResult(); }}
                                            className={`p-4 rounded-2xl border-2 text-left flex flex-col gap-0.5 transition-all focus:outline-none ${
                                                nationality === opt.id
                                                    ? 'border-safari-green bg-safari-green/5 ring-4 ring-safari-green/10'
                                                    : 'border-border hover:border-safari-green/40'
                                            }`}
                                        >
                                            <span className={`font-black uppercase text-sm leading-tight ${nationality === opt.id ? 'text-safari-green' : 'text-foreground'}`}>
                                                {opt.label}
                                            </span>
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{opt.sub}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* ③ Age + Group */}
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <FieldLabel icon={<TrendingUp className="w-4 h-4" />} label="Visitor Age" />
                                    <div className="flex bg-muted p-1 rounded-xl">
                                        {(['adult', 'child'] as AgeGroup[]).map(ag => (
                                            <button
                                                key={ag}
                                                onClick={() => { setAgeGroup(ag); resetResult(); }}
                                                className={`flex-1 py-2.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all focus:outline-none ${
                                                    ageGroup === ag
                                                        ? 'bg-white dark:bg-card text-safari-green shadow-sm'
                                                        : 'text-muted-foreground hover:text-foreground'
                                                }`}
                                            >
                                                {ag === 'adult' ? 'Adult 18+' : 'Child 5–17'}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <FieldLabel icon={<Users className="w-4 h-4" />} label="Group Size" />
                                    <NumberInput value={guests} min={1} suffix="Guests" onChange={v => { setGuests(v); resetResult(); }} />
                                </div>
                            </div>

                            {/* ④ Duration */}
                            <div className="space-y-3">
                                <FieldLabel icon={<Calendar className="w-4 h-4" />} label="Duration (Days / Nights)" />
                                <div className="flex flex-wrap items-center gap-3">
                                    <div className="flex-1 min-w-[120px]">
                                        <NumberInput value={duration} min={1} suffix="Days" onChange={v => { setDuration(v); resetResult(); }} />
                                    </div>
                                    <div className="flex gap-2 flex-wrap">
                                        {[1, 2, 3, 5, 7].map(d => (
                                            <button
                                                key={d}
                                                onClick={() => { setDuration(d); resetResult(); }}
                                                className={`w-10 h-10 text-xs font-black rounded-xl border transition-all focus:outline-none ${
                                                    duration === d
                                                        ? 'bg-safari-green text-white border-safari-green shadow'
                                                        : 'border-border text-muted-foreground hover:border-safari-green hover:text-foreground'
                                                }`}
                                            >
                                                {d}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* ⑤ Activities */}
                            <div className="space-y-3">
                                <FieldLabel icon={<Shield className="w-4 h-4" />} label="Activities Included" />
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {ACTIVITY_META.map(({ id, label, Icon, desc }) => {
                                        const active    = activities.includes(id);
                                        const mandatory = id === 'entry';
                                        return (
                                            <button
                                                key={id}
                                                onClick={() => toggleActivity(id)}
                                                disabled={mandatory}
                                                className={`relative p-4 rounded-2xl border-2 text-left transition-all focus:outline-none ${
                                                    active ? 'border-safari-green bg-safari-green/5' : 'border-border hover:border-safari-green/40'
                                                } ${mandatory ? 'cursor-default' : 'cursor-pointer'}`}
                                            >
                                                {active && (
                                                    <span className="absolute top-2 right-2 w-5 h-5 bg-safari-green rounded-full flex items-center justify-center">
                                                        <Check className="w-3 h-3 text-white" />
                                                    </span>
                                                )}
                                                <Icon className={`w-5 h-5 mb-2 ${active ? 'text-safari-green' : 'text-muted-foreground'}`} />
                                                <p className={`text-sm font-black uppercase tracking-tight ${active ? 'text-safari-green' : 'text-foreground'}`}>{label}</p>
                                                <p className="text-[10px] text-muted-foreground mt-0.5">{desc}</p>
                                                {mandatory && <p className="text-[9px] text-safari-gold font-black uppercase mt-1">Required</p>}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* ⑥ Vehicle Entry */}
                            <div className="space-y-3">
                                <FieldLabel icon={<TrendingUp className="w-4 h-4" />} label="Vehicle Entry (Optional)" />
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                    {VEHICLE_TYPES.map((v) => (
                                        <button
                                            key={v.id}
                                            onClick={() => { setVehicleType(v.id); resetResult(); }}
                                            className={`p-3 rounded-2xl border-2 text-center flex flex-col items-center justify-center gap-1 transition-all focus:outline-none ${
                                                vehicleType === v.id
                                                    ? 'border-safari-green bg-safari-green/5 ring-4 ring-safari-green/10'
                                                    : 'border-border hover:border-safari-green/40'
                                            }`}
                                        >
                                            <span className={`font-black uppercase text-[10px] leading-tight ${vehicleType === v.id ? 'text-safari-green' : 'text-foreground'}`}>
                                                {v.label}
                                            </span>
                                            <span className="text-[8px] font-bold text-muted-foreground uppercase leading-none">{v.id === 'none' ? 'None' : 'Registered'}</span>
                                        </button>
                                    ))}
                                </div>
                                {vehicleType !== 'none' && (
                                    <p className="text-[10px] text-muted-foreground italic px-1 pt-1 flex items-center gap-2">
                                        <Info className="w-3 h-3 text-safari-gold" />
                                        Rate depends on nationality ({isCitizen ? 'Local' : 'Foreign'} Registration assumed).
                                    </p>
                                )}
                            </div>

                            {/* Calculate CTA */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.97 }}
                                onClick={calculate}
                                disabled={calculating}
                                className="w-full py-5 rounded-2xl bg-safari-green text-white font-black uppercase tracking-widest text-sm shadow-xl shadow-safari-green/20 flex items-center justify-center gap-3 disabled:opacity-60 focus:outline-none transition-colors"
                            >
                                {calculating
                                    ? <><RefreshCcw className="w-5 h-5 animate-spin" /> Computing Rates…</>
                                    : <>Calculate My Trip Cost <ArrowRight className="w-5 h-5" /></>
                                }
                            </motion.button>
                        </div>
                    </motion.div>

                    {/* ─── RESULTS PANEL ─────────────────────── */}
                    <div className="lg:col-span-5">
                        <AnimatePresence mode="wait">
                            {result ? (
                                <motion.div
                                    key="result"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                                    className="bg-safari-green rounded-[2rem] p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden"
                                >
                                    <div className="absolute bottom-4 right-4 opacity-[0.07] pointer-events-none">
                                        <TrendingUp className="w-48 h-48" />
                                    </div>

                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between mb-6">
                                            <div>
                                                <h3 className="text-base font-black uppercase tracking-widest">Estimated Total</h3>
                                                {selectedArea.id !== 'all' && (
                                                    <p className="text-[11px] opacity-70 mt-1 flex items-center gap-1">
                                                        <MapPin className="w-3 h-3" /> {selectedArea.name}
                                                    </p>
                                                )}
                                            </div>
                                            <button onClick={handleReset} className="p-2 hover:bg-white/10 rounded-full transition-colors focus:outline-none" title="Reset Calculator">
                                                <RefreshCcw className="w-4 h-4" />
                                            </button>
                                        </div>

                                        {/* Total Amount */}
                                        <div className="mb-8">
                                            {isCitizen ? (
                                                <>
                                                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                                                        className="text-4xl sm:text-5xl font-black tracking-tighter mb-1"
                                                    >
                                                        {fmtTZS(result.totalTZS)}
                                                    </motion.div>
                                                    <p className="text-[11px] font-bold opacity-60 flex items-center gap-1.5">
                                                        <Globe2 className="w-3 h-3" /> Approx. {fmtUSD(result.totalUSD)} USD
                                                    </p>
                                                </>
                                            ) : (
                                                <>
                                                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                                                        className="text-4xl sm:text-5xl font-black tracking-tighter mb-1"
                                                    >
                                                        {fmtUSD(result.totalUSD)}
                                                        <span className="text-lg font-bold ml-2 opacity-60">USD</span>
                                                    </motion.div>
                                                    <p className="text-[11px] font-bold opacity-60 flex items-center gap-1.5">
                                                        <Globe2 className="w-3 h-3" /> Approx. {fmtTZS(result.totalTZS)}
                                                    </p>
                                                </>
                                            )}
                                        </div>

                                        {/* Breakdown */}
                                        <div className="pt-6 border-t border-white/10 space-y-4">
                                            <p className="text-[10px] font-black uppercase tracking-[0.3em] opacity-50 mb-4">Breakdown</p>
                                            {result.breakdown.map((item, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -8 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: i * 0.08 }}
                                                    className="flex justify-between items-start"
                                                >
                                                    <div>
                                                        <p className="text-sm font-bold">{item.label}</p>
                                                        <p className="text-[10px] opacity-50">{item.qty}</p>
                                                    </div>
                                                    <span className="font-black text-sm tabular-nums">
                                                        {item.currency === 'USD' ? fmtUSD(item.amount) : fmtTZS(item.amount)}
                                                    </span>
                                                </motion.div>
                                            ))}
                                            <div className="flex justify-between items-center pt-4 border-t border-white/10">
                                                <span className="text-xs font-black uppercase opacity-70">VAT (18%)</span>
                                                <span className="text-xs italic opacity-50">Included in rates</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Disclaimer */}
                                    <div className="mt-8 bg-white/10 border border-white/10 rounded-2xl p-5 relative z-10">
                                        <div className="flex gap-3 items-start">
                                            <Info className="w-4 h-4 shrink-0 mt-0.5 text-safari-gold" />
                                            <p className="text-[11px] leading-relaxed opacity-80">
                                                Estimate based on current standard TAWA tariffs. Fees may vary per reserve or season. Contact TAWA to confirm exact charges before your visit.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="rounded-[2rem] border-2 border-dashed border-border bg-muted/30 flex flex-col items-center justify-center text-center p-10 sm:p-12 min-h-[420px] lg:min-h-full"
                                >
                                    <div className="w-20 h-20 bg-card rounded-3xl flex items-center justify-center mb-6 shadow-sm ring-1 ring-border">
                                        <Calculator className="w-10 h-10 text-muted-foreground/30" />
                                    </div>
                                    <h3 className="text-lg font-black uppercase tracking-tight mb-2 text-foreground">Ready to Estimate?</h3>
                                    <p className="text-muted-foreground text-sm max-w-[220px] leading-relaxed mb-8">
                                        Fill in your visit details on the left and tap <strong>Calculate</strong>.
                                    </p>
                                    <div className="w-full max-w-xs space-y-3 text-left">
                                        {['Choose a protected area', 'Select visitor category', 'Set group size & duration', 'Pick activities', 'Click Calculate'].map((step, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className="w-6 h-6 rounded-full bg-safari-green/10 text-safari-green flex items-center justify-center text-[10px] font-black shrink-0">
                                                    {i + 1}
                                                </div>
                                                <span className="text-xs font-semibold text-muted-foreground">{step}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
