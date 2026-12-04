import { useParams, Link, useLocation } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { destinations as hardcodedDestinations } from "../data/destinations";
import {
    ArrowLeft, MapPin, Expand, Star, ShieldAlert,
    Info, Image as ImageIcon, Newspaper, Phone, Compass, Calendar, CheckCircle2,
    ArrowRight, X, Database, ArrowUpRight, Globe
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OptimizedImage from "../components/OptimizedImage";
import { motion, AnimatePresence } from "framer-motion";
import { getMediaUrl } from "../utils/media";
import useEmblaCarousel from 'embla-carousel-react';

const getTheme = (category: string) => {
    switch (category) {
        case "Game Reserve":
            return {
                primary: "text-safari-green",
                bgPrimary: "bg-safari-green",
                iconBg: "bg-safari-green/10",
                hoverBg: "hover:bg-safari-green hover:text-white group-hover:bg-safari-green group-hover:text-white",
                accent: "text-safari-gold",
                typeTitle: "Reserve Profile",
                aboutTitle: "About the Reserve",
                tourTitle: "Exclusive Safaris",
                buttonText: "Request Safari",
                hideBooking: false,
            };
        case "Game Controlled Area":
            return {
                primary: "text-orange-600",
                bgPrimary: "bg-orange-600",
                iconBg: "bg-orange-600/10",
                hoverBg: "hover:bg-orange-600 hover:text-white group-hover:bg-orange-600 group-hover:text-white",
                accent: "text-red-500",
                typeTitle: "GCA Overview",
                aboutTitle: "Discover the GCA",
                tourTitle: "Exclusive Safaris",
                buttonText: "Plan Expedition",
                hideBooking: false,
            };
        case "WMA":
            return {
                primary: "text-amber-700",
                bgPrimary: "bg-amber-700",
                iconBg: "bg-amber-700/10",
                hoverBg: "hover:bg-amber-700 hover:text-white group-hover:bg-amber-700 group-hover:text-white",
                accent: "text-emerald-600",
                typeTitle: "WMA Profile",
                aboutTitle: "Community & Wildlife",
                tourTitle: "Community Tours",
                buttonText: "Support Visit",
                hideBooking: false,
            };
        case "Ramsar Site":
        case "Island":
            return {
                primary: "text-blue-600",
                bgPrimary: "bg-blue-600",
                iconBg: "bg-blue-600/10",
                hoverBg: "hover:bg-blue-600 hover:text-white group-hover:bg-blue-600 group-hover:text-white",
                accent: "text-cyan-500",
                typeTitle: "Aquatic Profile",
                aboutTitle: "Wetland Ecosystem",
                tourTitle: "Water Excursions",
                buttonText: "Book Excursion",
                hideBooking: true,
            };
        case "Historical Site":
            return {
                primary: "text-[#8B5A2B]",
                bgPrimary: "bg-[#8B5A2B]",
                iconBg: "bg-[#8B5A2B]/10",
                hoverBg: "hover:bg-[#8B5A2B] hover:text-white group-hover:bg-[#8B5A2B] group-hover:text-white",
                accent: "text-amber-600",
                typeTitle: "Heritage Profile",
                aboutTitle: "Historical Legacy",
                tourTitle: "Heritage Walks",
                buttonText: "Book Walk",
                hideBooking: true,
            };
        case "Zoo & Wildlife Park":
            return {
                primary: "text-teal-600",
                bgPrimary: "bg-teal-600",
                iconBg: "bg-teal-600/10",
                hoverBg: "hover:bg-teal-600 hover:text-white group-hover:bg-teal-600 group-hover:text-white",
                accent: "text-yellow-500",
                typeTitle: "Park Information",
                aboutTitle: "About the Park",
                tourTitle: "Family Attractions",
                buttonText: "Get Tickets",
                hideBooking: false,
            };
        default:
            return {
                primary: "text-safari-green",
                bgPrimary: "bg-safari-green",
                iconBg: "bg-safari-green/10",
                hoverBg: "hover:bg-safari-green hover:text-white group-hover:bg-safari-green group-hover:text-white",
                accent: "text-safari-gold",
                typeTitle: "Destination Profile",
                aboutTitle: "About this Destination",
                tourTitle: "Exclusive Safaris",
                buttonText: "Inquire Now",
                hideBooking: false,
            };
    }
};

const DestinationDetail = () => {
    const { id } = useParams();
    const location = useLocation();
    const [destination, setDestination] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedTour, setSelectedTour] = useState<any>(null);
    const [selectedNews, setSelectedNews] = useState<any>(null);

    // Embla Setup for Hero
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 40 });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    // Manual Autoplay Logic
    useEffect(() => {
        if (!emblaApi) return;
        
        const interval = setInterval(() => {
            if (emblaApi.canScrollNext()) {
                emblaApi.scrollNext();
            } else {
                emblaApi.scrollTo(0);
            }
        }, 5000);

        emblaApi.on('select', onSelect);
        onSelect();

        return () => clearInterval(interval);
    }, [emblaApi, onSelect]);

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const baseUrl = import.meta.env.VITE_API_BASE_URL || '/api/';
                const slug = id.toLowerCase();
                const response = await fetch(`${baseUrl}destinations/${slug}`);
                
                // Fuzzy matching for hardcoded destinations to handle common typos like wamimbiki vs wami-mbiki
                const hardcoded = hardcodedDestinations.find((d) => {
                    const dId = d.id.toLowerCase();
                    return dId === slug || dId.replace(/-/g, '') === slug.replace(/-/g, '');
                });
                let data: any = null;

                if (response.ok) {
                    data = await response.json();
                }

                if (data && data.name) {
                    // Smart image resolution — backend already returns full absolute URLs from model accessors
                    const resolveUrl = (raw: string | null | undefined) => {
                        if (!raw) return null;
                        if (raw.startsWith('http')) return raw;  // already full URL
                        return getMediaUrl(raw);
                    };
                    const cmsImage = (data.image && data.image.length > 5) ? resolveUrl(data.image) : null;
                    const cmsGalleryFirst = (data.gallery && data.gallery.length > 0) 
                        ? resolveUrl(data.gallery[0].image_path || data.gallery[0].image) 
                        : null;
                    const fallbackImage = (hardcoded?.image) || (hardcoded?.gallery && hardcoded.gallery.length > 0 ? hardcoded.gallery[0] : "/images/destinations/general/hero1-min.jpeg");

                    setDestination({
                        id: data.slug || id,
                        name: data.name || hardcoded?.name || id,
                        category: data.category || hardcoded?.category || "Protected Area",
                        image: cmsImage || cmsGalleryFirst || fallbackImage,
                        area: data.area || hardcoded?.area || "N/A",
                        highlight: data.highlight || hardcoded?.highlight || "Protected Area",
                        description: data.description || hardcoded?.description || "",
                        aboutContent: data.about_content || hardcoded?.aboutContent || "",
                        contactPhone: data.contact_phone || hardcoded?.contactPhone || "+255 (0) 23 293 4204",
                        contactEmail: data.contact_email || hardcoded?.contactEmail || "info@tawa.go.tz",
                        safariBg: resolveUrl(data.safari_bg),
                        attractions: (data.attractions && data.attractions.length > 0) ? data.attractions : (hardcoded?.attractions || ["Untamed Wilderness", "Ecological Diversity"]),
                        tours: (data.tours && data.tours.length > 0) 
                            ? data.tours.map((t: any) => ({
                                ...(typeof t === 'string' ? { name: t } : t),
                                image: t.image ? resolveUrl(t.image) : null
                            })) 
                            : (hardcoded?.tours || ["Explore Wildlife Habitats", "Guided Photography Safaris"]),
                        gallery: Array.isArray(data.gallery) && data.gallery.length > 0 
                            ? data.gallery
                                .map((g: any) => {
                                    const rawPath = typeof g === 'string' ? g : (g.image_path || g.image || g.url);
                                    return resolveUrl(rawPath);
                                })
                                .filter((url: any) => typeof url === 'string' && url.length > 5)
                            : (hardcoded?.gallery || []),
                        news: (data.news || []).map((n: any) => ({
                            title: n.title || (n.content && n.content.length > 50 ? n.content.substring(0, 47) + '...' : n.content) || (n.type === 'Announcement' ? 'Field Directive' : 'Field Update'),
                            content: n.content || n.description || "No further details provided.",
                            date: n.start_date || n.date || n.created_at,
                            type: n.type || n.category || 'News',
                            isAnnouncement: !!n.type || (n.category && n.category.toLowerCase().includes('announcement')),
                            isEvent: (n.type && n.type.toLowerCase().includes('event')) || (n.category && n.category.toLowerCase().includes('event')),
                            slug: n.slug || (n.id ? `ann-${n.id}` : `news-${Math.random()}`)
                        })),
                        publications: (data.publications || []).map((p: any) => ({
                            title: p.title,
                            file_path: resolveUrl(p.file_path)
                        }))
                    });
                } else if (hardcoded) {
                    setDestination(hardcoded);
                } else {
                    throw new Error("No destination found");
                }
            } catch (err) {
                console.warn("Using localized hardcoded destination fallback.", err);
                const hardcoded = hardcodedDestinations.find((d) => d.id === id || d.id === id.toLowerCase());
                setDestination(hardcoded || {
                    id: id,
                    name: id.split('-').join(' ').toUpperCase(),
                    category: "Protected Area",
                    image: "/images/destinations/general/hero1-min.jpeg",
                    area: "N/A",
                    highlight: "TAWA Regulated Zone",
                    description: "Details loading soon.",
                    aboutContent: "This area is managed by TAWA.",
                    attractions: ["Wildlife"],
                    tours: ["Safaris"],
                    gallery: [],
                    news: []
                });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const destinationMenuItems = [
        { label: "About", href: `#about`, isLocal: true },
        { label: "Experiences", href: `#tours`, isLocal: true },
        { label: "Gallery", href: `#gallery`, isLocal: true },
        { label: "News", href: `#news`, isLocal: true },
        { label: "All Safaris", href: `#tours`, isLocal: true },
        { label: "Main Site", href: `/`, isLocal: false, variant: 'primary' },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col pt-[120px] md:pt-[180px]">
                <Navbar />
                <div className="max-w-7xl mx-auto px-4 py-16 text-center flex-grow flex items-center justify-center">
                    <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!destination) return null;

    // Derived Categorization
    const announcements = (destination.news || []).filter((n: any) => n.isAnnouncement);
    const events = (destination.news || []).filter((n: any) => n.isEvent);
    const regularNews = (destination.news || []).filter((n: any) => !n.isAnnouncement && !n.isEvent);

    // Hero Slider Images: Combine main image with some gallery photos for context
    const heroSliderImages = [destination.image, ...(destination.gallery || [])].slice(0, 6);

    return (
        <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
            
            {/* Fixed Navigation Header */}
            <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-6xl">
                <div className="bg-[#1b321a] border border-white/10 rounded-full p-2 flex items-center justify-between shadow-2xl px-6 py-3">
                    <Link to="/" className="flex items-center gap-3">
                        <img loading="lazy" decoding="async" src="/logo.png" alt="TAWA" className="w-10 h-10 object-contain brightness-0 invert" />
                        <div className="hidden sm:block text-left">
                            <h1 className="text-white text-[10px] font-black uppercase tracking-tighter leading-none">{destination.name}</h1>
                            <p className="text-white/40 text-[7px] font-bold uppercase tracking-widest">{destination.category}</p>
                        </div>
                    </Link>

                    <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[60%] sm:max-w-none px-2 mask-linear-right sm:mask-none">
                        {destinationMenuItems.map((item, i) => (
                            item.isLocal ? (
                                <a
                                    key={i}
                                    href={item.href}
                                    className="px-3 sm:px-4 py-2 text-white/70 hover:text-white text-[8px] sm:text-[9px] font-black uppercase tracking-widest transition-all hover:bg-white/10 rounded-full whitespace-nowrap"
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <Link
                                    key={i}
                                    to={item.href}
                                    className={`px-3 sm:px-4 py-2 rounded-full text-[8px] sm:text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${
                                        item.variant === 'primary' 
                                            ? 'bg-safari-gold text-[#1b321a] hover:bg-white' 
                                            : 'text-white/70 hover:text-white hover:bg-white/10'
                                    }`}
                                >
                                    {item.label === 'Main Site' && <Globe className="w-3 h-3" />}
                                    {item.label === 'All Safaris' && <Compass className="w-3 h-3 block md:hidden" />}
                                    <span>
                                        {item.label}
                                    </span>
                                </Link>
                            )
                        ))}
                    </nav>
                </div>
            </div>

            {/* Hero Header Carousel */}
            <div className="relative h-[85vh] w-full overflow-hidden">
                <div className="embla w-full h-full" ref={emblaRef}>
                    <div className="embla__container h-full flex">
                        {heroSliderImages.map((img, index) => (
                            <div className="embla__slide flex-[0_0_100%] h-full relative" key={index}>
                                <OptimizedImage
                                    src={img}
                                    alt={`${destination.name} slide ${index + 1}`}
                                    priority={index === 0}
                                    className="w-full h-full object-cover transition-transform [transition-duration:10000ms] ease-linear scale-100"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hero Indicators */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-30">
                    {heroSliderImages.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => emblaApi?.scrollTo(i)}
                            className={`h-1.5 transition-all duration-500 rounded-full ${i === selectedIndex ? 'w-12 bg-safari-gold shadow-[0_0_15px_rgba(234,180,5,0.8)]' : 'w-4 bg-white/20 hover:bg-white/50'}`}
                            aria-label={`Go to slide ${i + 1}`}
                        />
                    ))}
                </div>

                <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-7xl mx-auto pb-32 pointer-events-none">
                    <motion.div
                        key={selectedIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Link to="/destinations" className="text-white/60 hover:text-white flex items-center gap-2 mb-8 w-fit transition-all group uppercase text-[10px] font-black tracking-widest pointer-events-auto">
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Explorations
                        </Link>
                        <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] w-fit mb-6 block shadow-2xl text-white ${getTheme(destination.category || '').bgPrimary}`}>
                            {destination.category || "Protected Area"}
                        </span>
                        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white uppercase tracking-tighter font-montserrat drop-shadow-2xl mb-4 leading-[0.9] break-words">
                            {destination.name}
                        </h1>
                        <p className="text-white/90 text-sm sm:text-xl md:text-2xl font-bold max-w-2xl flex items-center gap-3 uppercase tracking-wide">
                            <MapPin className={`w-4 h-4 sm:w-6 sm:h-6 ${getTheme(destination.category || '').accent}`} /> {destination.highlight}
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Main Content Sections */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32">
                
                {/* Horizontal Quick Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-12 bg-card rounded-3xl md:rounded-[4rem] border border-border shadow-2xl relative -mt-20 md:-mt-40 z-20 backdrop-blur-3xl bg-card/90">
                    <div className="flex flex-col items-center text-center group">
                        <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl mb-3 md:mb-5 flex items-center justify-center transition-all ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <MapPin className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <span className="text-[8px] md:text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Sector Type</span>
                        <span className="font-black text-foreground text-[10px] md:text-sm uppercase tracking-tight">{destination.category}</span>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl mb-3 md:mb-5 flex items-center justify-center transition-all ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <Expand className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <span className="text-[8px] md:text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Total Area</span>
                        <span className="font-black text-foreground text-[10px] md:text-sm uppercase tracking-tight">{destination.area !== "N/A" ? destination.area : "Extensive Zone"}</span>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl mb-3 md:mb-5 flex items-center justify-center transition-all ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <Phone className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <span className="text-[8px] md:text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Zonal Phone</span>
                        <span className="font-black text-foreground text-[10px] md:text-sm uppercase tracking-tight">{destination.contactPhone}</span>
                    </div>
                    <div className="flex flex-col items-center text-center group">
                        <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl mb-3 md:mb-5 flex items-center justify-center transition-all ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <Calendar className="w-5 h-5 md:w-7 md:h-7" />
                        </div>
                        <span className="text-[8px] md:text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Operational</span>
                        <span className="font-black text-foreground text-[10px] md:text-sm uppercase tracking-tight">Daily 06-18h</span>
                    </div>
                </div>

                {/* About Section */}
                <section id="about" className="scroll-mt-48 max-w-5xl mx-auto">
                    <div className="flex flex-col items-center text-center mb-10 md:mb-20">
                        <div className={`p-4 md:p-5 rounded-2xl md:rounded-3xl mb-6 md:mb-8 ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <Info className="w-8 h-8 md:w-10 md:h-10" />
                        </div>
                        <h2 className="text-3xl md:text-6xl font-black text-foreground font-montserrat uppercase tracking-tight mb-6 md:mb-10">About the {destination.category}</h2>
                        <div className="prose prose-lg md:prose-xl dark:prose-invert max-w-none">
                            <p className="text-foreground font-bold leading-relaxed mb-6 md:mb-10 text-lg md:text-2xl">
                                {destination.description}
                            </p>
                            <div className="text-muted-foreground text-base md:text-xl leading-relaxed whitespace-pre-line text-justify font-medium opacity-80">
                                {destination.aboutContent || "Detailed information for this specific reserve is available through the Zonal office registry."}
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 md:mt-24">
                        <h3 className={`text-xl md:text-2xl font-black mb-8 md:mb-12 font-montserrat uppercase flex items-center justify-center gap-2 md:gap-4 ${getTheme(destination.category || '').primary}`}>
                            <div className="w-8 md:w-16 h-px bg-current opacity-20" />
                            <Star className="w-6 h-6 md:w-8 md:h-8 fill-current" /> Landscape Highlights
                            <div className="w-8 md:w-16 h-px bg-current opacity-20" />
                        </h3>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            {destination.attractions.map((attraction, i) => (
                                <div key={i} className="flex flex-col items-center text-center p-6 md:p-10 bg-card rounded-2xl md:rounded-[3rem] border border-border shadow-sm hover:shadow-2xl hover:border-safari-gold/20 transition-all group">
                                    <div className={`w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-4 md:mb-8 transition-all ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                                        <CheckCircle2 className="w-5 h-5 md:w-8 md:h-8" />
                                    </div>
                                    <span className="font-black text-foreground uppercase tracking-tight text-[10px] md:text-base">{attraction}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Activities Grid Section */}
                <section id="tours" className="scroll-mt-48">
                    <div className="flex flex-col items-center text-center mb-12 md:mb-20">
                        <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-6 ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <Compass className="w-8 h-8 md:w-10 md:h-10" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase tracking-tight">Tours & Activities</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                    {(destination.tours || ["Explore Wildlife Habitats", "Guided Photography Safaris"]).map((tour, i) => {
                        const tourName = typeof tour === 'string' ? tour : tour.name;
                        const isExclusive = typeof tour === 'object' && tour.is_exclusive;
                        const tourImage = (typeof tour === 'object' && tour.image) ? tour.image : destination.image;
                        
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                onClick={() => setSelectedTour({ ... (typeof tour === 'string' ? { name: tour } : tour), index: i, image: tourImage })}
                                className="relative group h-[400px] md:h-[550px] rounded-3xl md:rounded-[4rem] overflow-hidden cursor-pointer shadow-2xl border border-border transition-all flex flex-col justify-end"
                            >
                                <div className="absolute inset-0">
                                    <OptimizedImage
                                        src={tourImage}
                                        alt={tourName}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                                </div>

                                <div className="relative z-10 p-6 md:p-12">
                                    <div className="flex gap-2 mb-4 md:mb-6">
                                        {isExclusive && (
                                            <span className="px-3 py-1 bg-safari-gold text-black text-[8px] md:text-[10px] font-black uppercase tracking-widest rounded-full">Exclusive</span>
                                        )}
                                        <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest rounded-full">TAWA Certified</span>
                                    </div>
                                    <h4 className="text-white text-2xl md:text-4xl font-black uppercase tracking-tight mb-4 md:mb-6 group-hover:text-safari-gold transition-colors leading-tight">{tourName}</h4>
                                    <div className="flex items-center justify-between pt-4 md:pt-8 border-t border-white/10">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-full bg-safari-gold/20 flex items-center justify-center text-safari-gold">
                                                <CheckCircle2 className="w-4 h-4" />
                                            </div>
                                            <span className="text-white text-[9px] font-black uppercase tracking-widest">Verified</span>
                                        </div>
                                        <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 text-white/40 group-hover:text-safari-gold transition-all" />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                    </div>
                </section>

                {/* Gallery Grid */}
                <section id="gallery" className="scroll-mt-48">
                    <div className="flex flex-col items-center text-center mb-12 md:mb-20">
                        <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-6 ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                            <ImageIcon className="w-8 h-8 md:w-10 md:h-10" />
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase tracking-tight">Visual Gallery</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {(destination.gallery || [destination.image]).map((img, i) => (
                            <div key={i} className={`group relative rounded-2xl md:rounded-[3rem] overflow-hidden cursor-zoom-in shadow-xl ${i % 5 === 0 ? "md:col-span-2 md:row-span-2 h-[400px] md:h-[650px]" : "h-[180px] md:h-[310px]"}`}>
                                <OptimizedImage
                                    src={img}
                                    priority={i === 0}
                                    alt={`${destination.name} photo ${i + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                                      <Expand className="w-6 h-6 md:w-8 md:h-8" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Intelligence Center: News, Announcements & Events */}
                <section id="news" className="scroll-mt-48 space-y-16 md:space-y-24">
                    
                    {/* Latest Announcements */}
                    {announcements.length > 0 && (
                        <div>
                            <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12">
                                <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                                    <ShieldAlert className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">Announcements</h2>
                                    <p className="text-muted-foreground text-[8px] md:text-xs font-black uppercase tracking-widest mt-1">Direct from Zonal Communications</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                {announcements.map((item, i) => (
                                    <div 
                                        key={i} 
                                        onClick={() => setSelectedNews(item)}
                                        className="p-6 md:p-10 bg-amber-500/5 rounded-3xl md:rounded-[3.5rem] border border-amber-500/20 shadow-xl hover:shadow-2xl hover:bg-amber-500/10 transition-all cursor-pointer group relative overflow-hidden"
                                    >
                                        <div className="absolute top-0 right-0 p-4 md:p-6 opacity-10 group-hover:opacity-30 transition-opacity">
                                            <ShieldAlert className="w-12 h-12 md:w-20 md:h-20 text-amber-500" />
                                        </div>
                                        <div className="flex items-center gap-3 mb-6 md:mb-8">
                                            <span className="bg-amber-500 text-white text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-lg">Urgent</span>
                                            <span className="text-amber-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest">
                                                {new Date(item.date).toLocaleDateString('en-US', {day:'numeric', month:'short', year:'numeric'})}
                                            </span>
                                        </div>
                                        <h4 className="font-black text-xl md:text-2xl text-foreground font-montserrat tracking-tight uppercase leading-[1.2] line-clamp-3 mb-6 md:mb-8">
                                            {item.title || "Field Directive"}
                                        </h4>
                                        <div className="pt-6 md:pt-8 border-t border-amber-500/10 flex items-center justify-between">
                                            <span className="text-[8px] md:text-[10px] font-black text-amber-600 uppercase tracking-widest">Read Directive</span>
                                            <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-amber-600" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Upcoming Events */}
                    {events.length > 0 && (
                        <div>
                            <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12">
                                <div className={`p-2 md:p-3 rounded-xl md:rounded-2xl ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                                    <Calendar className="w-6 h-6 md:w-8 md:h-8" />
                                </div>
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tight font-montserrat">Field Events</h2>
                                    <p className="text-muted-foreground text-[8px] md:text-xs font-black uppercase tracking-widest mt-1">Field Activities & Seasonal Programs</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                {events.map((item, i) => (
                                    <div 
                                        key={i} 
                                        onClick={() => setSelectedNews(item)}
                                        className="p-6 md:p-10 bg-card rounded-3xl md:rounded-[3.5rem] border border-border shadow-lg hover:shadow-2xl hover:border-safari-green/30 transition-all cursor-pointer group flex flex-col justify-between"
                                    >
                                        <div>
                                            <div className="flex items-center gap-3 mb-6 md:mb-8">
                                                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-safari-green/10 flex flex-col items-center justify-center text-safari-green border border-safari-green/20">
                                                    <span className="text-[7px] md:text-[8px] font-black uppercase leading-none">{new Date(item.date).toLocaleDateString('en-US', {month:'short'})}</span>
                                                    <span className="text-base md:text-lg font-black leading-none">{new Date(item.date).getDate()}</span>
                                                </div>
                                                <span className="text-safari-green text-[8px] md:text-[10px] font-black uppercase tracking-widest">Upcoming Event</span>
                                            </div>
                                            <h4 className="font-black text-xl md:text-2xl text-foreground font-montserrat tracking-tight uppercase leading-[1.2] line-clamp-2">
                                                {item.title}
                                            </h4>
                                        </div>
                                        <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-border/5 flex items-center justify-between">
                                            <div className="flex -space-x-2 md:-space-x-3">
                                               {[1,2,3].map(j => <div key={j} className="w-6 h-6 md:w-8 md:h-8 rounded-full border-2 border-card bg-muted/20" />)}
                                            </div>
                                            <span className="text-safari-gold text-[8px] md:text-[10px] font-black uppercase tracking-widest">Inquire</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Field Updates & News */}
                    <div>
                        <div className="flex flex-col items-center text-center mb-10 md:mb-16">
                            <div className={`p-3 md:p-4 rounded-xl md:rounded-2xl mb-4 md:mb-6 ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                                <Newspaper className="w-8 h-8 md:w-10 md:h-10" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-black text-foreground font-montserrat uppercase tracking-tight">Field Updates</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                            {regularNews.length > 0 ? regularNews.map((item, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => setSelectedNews(item)}
                                    className="p-8 md:p-12 bg-card rounded-3xl md:rounded-[4rem] border border-border shadow-lg hover:shadow-2xl hover:border-safari-gold/30 transition-all cursor-pointer flex flex-col justify-between group relative"
                                >
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-6 md:mb-8">
                                            <span className={`${getTheme(destination.category || '').primary} text-[9px] md:text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-2 md:gap-3`}>
                                                <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                                                {new Date(item.date).toLocaleDateString('en-US', {day:'numeric', month:'short', year:'numeric'})}
                                            </span>
                                        </div>
                                        <h4 className="font-black text-xl md:text-3xl text-foreground group-hover:text-safari-gold transition-colors font-montserrat tracking-tight uppercase leading-[1.1] line-clamp-3">
                                            {item.title || "Observation Bulletin"}
                                        </h4>
                                    </div>
                                    <div className="mt-8 md:mt-12 flex items-center justify-between pt-8 md:pt-10 border-t border-border/10">
                                        <span className="text-[9px] md:text-[11px] font-black text-muted-foreground uppercase tracking-widest">Read Briefing</span>
                                        <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-3xl bg-muted/30 flex items-center justify-center group-hover:bg-safari-gold/20 transition-all shadow-sm border border-border/10">
                                            <ArrowUpRight className="w-5 h-5 md:w-7 md:h-7 text-foreground/50 group-hover:text-safari-gold" />
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="col-span-full p-12 md:p-24 text-center bg-muted/10 rounded-3xl md:rounded-[4rem] border border-dashed border-border flex flex-col items-center">
                                    <Newspaper className="w-12 h-12 md:w-20 md:h-20 text-muted-foreground/20 mb-6 md:mb-8" />
                                    <p className="text-muted-foreground font-black uppercase text-xs md:text-base tracking-[0.3em]">No Active Field Reports</p>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Booking & Visitation Section */}
                <section id="book" className="scroll-mt-48 max-w-5xl mx-auto">
                    <div className="bg-card shadow-2xl rounded-3xl md:rounded-[4rem] p-10 md:p-20 border border-border text-center overflow-hidden relative">
                        <div className="relative z-10">
                            <div className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-[2.5rem] mx-auto mb-6 md:mb-10 flex items-center justify-center text-white shadow-2xl ${getTheme(destination.category || '').bgPrimary}`}>
                                <Calendar className="w-8 h-8 md:w-12 md:h-12" />
                            </div>
                            <h2 className="text-3xl md:text-6xl font-black text-foreground font-montserrat uppercase tracking-tight mb-4 md:mb-6">Book Your Visit</h2>
                            <p className="text-sm md:text-xl text-muted-foreground mb-10 md:text-16 max-w-3xl mx-auto uppercase tracking-wide font-bold italic opacity-70">"Submit your request for official entrance clearance."</p>
                            
                            <form className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-left max-w-4xl mx-auto">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-muted-foreground tracking-[0.2em] px-2">Arrival</label>
                                    <input type="date" className="w-full bg-background border border-border rounded-2xl md:rounded-[2rem] px-6 py-4 md:px-8 md:py-5 focus:ring-8 ring-safari-gold/10 outline-none font-bold uppercase text-[10px]" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-muted-foreground tracking-[0.2em] px-2">Visitors</label>
                                    <select className="w-full bg-background border border-border rounded-2xl md:rounded-[2rem] px-6 py-4 md:px-8 md:py-5 focus:ring-8 ring-safari-gold/10 outline-none font-bold uppercase text-[10px]">
                                        <option>Solo</option>
                                        <option>Small (2-5)</option>
                                        <option>Large (6+)</option>
                                    </select>
                                </div>
                                <div className="flex items-end">
                                    <button
                                        type="button"
                                        className={`w-full py-4 md:py-5 rounded-2xl md:rounded-[2rem] text-white font-black uppercase tracking-[0.2em] text-[10px] transition-all shadow-2xl ${getTheme(destination.category || '').bgPrimary}`}
                                    >
                                        {getTheme(destination.category || '').buttonText}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </section>

                {/* Official Resources */}
                {(destination.publications && destination.publications.length > 0) && (
                    <section id="publications" className="scroll-mt-48">
                        <div className="flex flex-col items-center text-center mb-20">
                            <div className={`p-4 rounded-2xl mb-6 ${getTheme(destination.category || '').iconBg} ${getTheme(destination.category || '').primary}`}>
                                <Database className="w-10 h-10" />
                            </div>
                            <h2 className="text-5xl font-black text-foreground font-montserrat uppercase tracking-tight">Official Resources</h2>
                        </div>
                        <div className="grid md:grid-cols-3 gap-10">
                            {destination.publications.map((pub, i) => (
                                <a 
                                    key={i}
                                    href={pub.file_path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-12 bg-card rounded-[4rem] border border-border/50 hover:border-safari-gold/40 hover:shadow-2xl transition-all group flex flex-col justify-between"
                                >
                                    <div className="w-16 h-16 rounded-[2rem] bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-safari-gold/10 group-hover:text-safari-gold transition-all mb-10 shadow-sm">
                                        <Database className="w-8 h-8" />
                                    </div>
                                    <div className="mb-8">
                                        <span className="text-[11px] font-black text-muted-foreground uppercase tracking-widest block mb-2">Technical Guide</span>
                                        <h5 className="font-black text-foreground text-2xl uppercase tracking-tighter line-clamp-2 leading-tight">{pub.title}</h5>
                                    </div>
                                    <div className="flex items-center justify-between pt-10 border-t border-border/10">
                                        <span className="text-[10px] font-black text-muted-foreground/50 uppercase tracking-[0.2em]">Portable File</span>
                                        <div className="flex items-center gap-3 text-safari-gold">
                                            <span className="text-[11px] font-black uppercase tracking-widest">Download</span>
                                            <ArrowRight className="w-5 h-5" />
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </section>
                )}

            </div>
            
            <Footer />
            
            {/* Tour Detail Modal */}
            {selectedTour && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedTour(null)}
                        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                    />
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="relative w-full max-w-3xl bg-card rounded-[3.5rem] overflow-hidden border border-border shadow-2xl overflow-y-auto max-h-[95vh] custom-scrollbar"
                    >
                        <button 
                            onClick={() => setSelectedTour(null)}
                            className="absolute top-8 right-8 z-20 w-12 h-12 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-all border border-white/20"
                        >
                            <X className="w-7 h-7" />
                        </button>
                        
                        <div className="h-[400px] relative">
                            <img loading="lazy" decoding="async" src={selectedTour.image || destination.image} className="w-full h-full object-cover" alt={selectedTour.name} />
                            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                            <div className="absolute bottom-10 left-12">
                                {selectedTour.is_exclusive && (
                                    <span className="px-4 py-1.5 rounded-full bg-safari-gold text-white text-[10px] font-black uppercase tracking-widest mb-4 inline-block shadow-2xl">Exclusive Expedition</span>
                                )}
                                <h3 className="text-5xl font-black text-foreground uppercase tracking-tighter leading-none">{selectedTour.name}</h3>
                            </div>
                        </div>
                        
                        <div className="p-12 space-y-12">
                            <div className="space-y-4">
                                <h4 className="text-safari-green text-[10px] font-black uppercase tracking-[0.3em] border-b border-safari-green/10 pb-3">Official Briefing</h4>
                                <p className="text-muted-foreground text-lg leading-relaxed font-medium">
                                    {selectedTour.description || `Embark on an official TAWA guided exploration of ${destination.name}. Our experienced rangers will lead you through pristine ecosystems, ensuring a safe and profound ecological encounter.`}
                                </p>
                            </div>
                            
                            <div className="space-y-6">
                                <h4 className="text-safari-green text-[10px] font-black uppercase tracking-[0.3em] border-b border-safari-green/10 pb-3">Regulatory Tariffs (Entrance Fees)</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                    <div className="bg-safari-green/5 p-6 rounded-[2rem] border border-safari-green/10 shadow-sm text-center">
                                        <div className="text-[10px] font-black uppercase text-safari-green/50 tracking-widest mb-2">Domestic (TZ)</div>
                                        <div className="font-black text-safari-green text-2xl tracking-tighter">{selectedTour.domestic_price || '10,000 TZS'}</div>
                                        <div className="text-[9px] text-muted-foreground uppercase mt-2 font-bold opacity-60">Per Adult</div>
                                    </div>
                                    <div className="bg-safari-green/5 p-6 rounded-[2rem] border border-safari-green/10 shadow-sm text-center">
                                        <div className="text-[10px] font-black uppercase text-safari-green/50 tracking-widest mb-2">International</div>
                                        <div className="font-black text-safari-green text-2xl tracking-tighter">{selectedTour.international_price || '$50 USD'}</div>
                                        <div className="text-[9px] text-muted-foreground uppercase mt-2 font-bold opacity-60">Per Adult</div>
                                    </div>
                                    <div className="bg-safari-green/5 p-6 rounded-[2rem] border border-safari-green/10 shadow-sm text-center">
                                        <div className="text-[10px] font-black uppercase text-safari-green/50 tracking-widest mb-2">Young Rangers</div>
                                        <div className="font-black text-safari-green text-2xl tracking-tighter">{selectedTour.children_price || '5,000 TZS'}</div>
                                        <div className="text-[9px] text-muted-foreground uppercase mt-2 font-bold opacity-60">Under 12 Years</div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-muted/30 p-6 rounded-[2.5rem] border border-border flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg border border-border"><Calendar className="w-7 h-7 text-safari-green" /></div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Peak Season</div>
                                        <div className="text-sm font-black uppercase">{selectedTour.best_time || 'June - Sept'}</div>
                                    </div>
                                </div>
                                <div className="bg-muted/30 p-6 rounded-[2.5rem] border border-border flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-lg border border-border"><Info className="w-7 h-7 text-safari-green" /></div>
                                    <div>
                                        <div className="text-[10px] font-black uppercase text-muted-foreground tracking-widest mb-1">Party Size</div>
                                        <div className="text-sm font-black uppercase">{selectedTour.group_size || 'Max 8 Pax'}</div>
                                    </div>
                                </div>
                            </div>
                            
                             <div className="pt-10 border-t border-safari-green/10">
                                <div className="flex items-center gap-6 p-8 bg-safari-green text-white rounded-[3rem] shadow-2xl border border-safari-gold/30">
                                    <div className="p-4 bg-white/20 rounded-2xl backdrop-blur-md">
                                        <ShieldAlert className="w-7 h-7 text-safari-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-black uppercase tracking-widest mb-1">Official Verification</h4>
                                        <p className="text-[11px] opacity-80 font-bold uppercase tracking-widest leading-relaxed">Regulatory Standard Enforced by TAWA (Tanzania Wildlife Management Authority)</p>
                                    </div>
                                </div>
                             </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* News Detail Modal */}
            {selectedNews && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedNews(null)}
                        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                    />
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        className="relative z-10 w-full max-w-4xl bg-card border border-border rounded-[4rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                    >
                        <div className="p-16 overflow-y-auto custom-scrollbar">
                            <div className="flex items-center gap-4 mb-10">
                                <span className={`${getTheme(destination.category || '').primary} text-[11px] font-black uppercase tracking-[0.3em] flex items-center gap-3`}>
                                    <Calendar className="w-5 h-5" />
                                    {new Date(selectedNews.date).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                                </span>
                                <div className="w-1.5 h-1.5 rounded-full bg-border" />
                                <span className="text-muted-foreground text-[11px] font-black uppercase tracking-widest opacity-60">HQ Bulletin</span>
                            </div>

                            <h3 className="text-4xl md:text-5xl font-black text-foreground font-montserrat uppercase tracking-tighter mb-12 leading-[1.1]">
                                {selectedNews.title}
                            </h3>

                            <div className="prose prose-xl dark:prose-invert max-w-none">
                                <div className="text-foreground/90 font-medium leading-[1.8] whitespace-pre-line text-xl italic font-serif">
                                    {selectedNews.content || "Full documentation for this event is archived at the Zonal HQ."}
                                </div>
                            </div>

                            <div className="mt-16 pt-12 border-t border-border/10 flex items-center justify-between">
                                <button 
                                    onClick={() => setSelectedNews(null)}
                                    className="px-10 py-4 bg-muted text-muted-foreground rounded-3xl font-black uppercase text-[11px] tracking-widest hover:bg-muted/80 transition-all border border-border shadow-sm"
                                >
                                    Dismiss Update
                                </button>
                                <div className="flex items-center gap-4 text-safari-gold bg-safari-gold/5 px-8 py-4 rounded-3xl border border-safari-gold/20">
                                    <CheckCircle2 className="w-6 h-6" />
                                    <span className="text-[11px] font-black uppercase tracking-widest">Authenticated by TAWA CMS</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default DestinationDetail;
