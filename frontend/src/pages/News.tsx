import { motion } from "framer-motion";
import { ArrowLeft, Newspaper, ArrowRight, FileText, Download, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import OptimizedImage from "../components/OptimizedImage";
import api from "../api";
import { getMediaUrl } from "../utils/media";

const News = () => {
    const [news, setNews] = useState<any[]>([]);
    const [publications, setPublications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [newsRes, announcementsRes, pubRes] = await Promise.all([
                    api.getNews(),
                    api.getAnnouncements(),
                    api.getPublications()
                ]);

                // Map news
                const newsData = newsRes.data;

                // Map announcements 
                const announcementData = announcementsRes.data.map((item: any) => ({
                    ...item,
                    category: item.type || 'Announcement',
                    image: item.image_path,
                    slug: `ann-${item.id}` 
                }));

                // Combine and sort (Latest first). Announcements usually use created_at, News use date.
                const combined = [...newsData, ...announcementData]
                   .sort((a, b) => new Date(b.created_at || b.date).getTime() - new Date(a.created_at || a.date).getTime());

                setNews(combined);
                setPublications(pubRes.data.slice(0, 3));
            } catch (err) {
                console.error("Error fetching news/pubs/announcements:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const resolveImage = (img?: string) => {
        return getMediaUrl(img);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const formatShortDate = (dateString: string) => {
        const d = new Date(dateString);
        return {
            day: d.getDate(),
            month: d.toLocaleString('default', { month: 'short' })
        };
    };

    const featured = news[0];
    
    // Group news by year and month (excluding featured if you want, but better to group all or all non-featured)
    const itemsToGroup = news.slice(1).filter(item => item.category !== 'Upcoming');
    const groupedNews = itemsToGroup.reduce((acc: any, item) => {
        const date = new Date(item.date || item.created_at);
        const year = date.getFullYear();
        const monthIndex = date.getMonth();
        const monthName = date.toLocaleString('default', { month: 'long' });
        
        if (!acc[year]) acc[year] = {};
        if (!acc[year][monthIndex]) acc[year][monthIndex] = { name: monthName, items: [] };
        acc[year][monthIndex].items.push(item);
        return acc;
    }, {});

    const sortedYears = Object.keys(groupedNews).sort((a, b) => Number(b) - Number(a));

    const upcomingEvents = news.filter(item => item.category === 'Upcoming').slice(0, 3);

    if (loading) return <div className="min-h-screen bg-background pt-40 text-center uppercase font-black tracking-widest">Loading Updates...</div>;

    return (
        <div className="min-h-screen bg-background flex flex-col pt-32 md:pt-[180px] lg:pt-[220px]">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-grow w-full">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <Link to="/" className="text-primary hover:text-[#5F7F2E] font-medium flex items-center justify-center gap-2 mb-6 transition-colors w-fit mx-auto">
                        <ArrowLeft className="w-5 h-5" /> Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat mb-4">
                        TAWA News & Updates
                    </h1>
                    <p className="text-lg text-muted-foreground mx-auto max-w-2xl">
                        Stay informed on the latest developments, conservation events, and announcements from across our locations.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-12">
                    {/* Featured Article */}
                    {featured && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="group relative bg-card rounded-3xl shadow-xl overflow-hidden border border-border/50 flex flex-col md:flex-row cursor-pointer hover:shadow-2xl transition-all duration-300"
                        >
                            <Link to={`/news/${featured.slug || featured.id}`} className="md:w-1/2 h-64 md:h-auto relative overflow-hidden block">
                                <OptimizedImage
                                    src={resolveImage(featured.image)}
                                    alt={featured.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    containerClassName="w-full h-full"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-4 py-1.5 rounded-full bg-safari-gold text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
                                        Featured
                                    </span>
                                </div>
                            </Link>
                            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-card relative">
                                <div className="flex items-center gap-3 text-sm font-semibold text-primary mb-4">
                                    <span className="flex items-center gap-1"><Newspaper className="w-4 h-4" /> {featured.category}</span>
                                    <span className="text-muted-foreground">•</span>
                                    <span className="text-muted-foreground">{formatDate(featured.date || featured.created_at)}</span>
                                </div>
                                <Link to={`/news/${featured.slug || featured.id}`}>
                                    <h2 className="text-3xl font-black text-foreground mb-4 font-montserrat leading-tight group-hover:text-primary transition-colors uppercase tracking-tight">
                                        {featured.category === 'Announcement' && (featured.title.toLowerCase().includes('important update') || featured.title.toLowerCase().includes('announcement'))
                                            ? (featured.content ? featured.content.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...' : featured.title)
                                            : featured.title
                                        }
                                    </h2>
                                </Link>
                                 <p className="text-lg text-foreground/80 leading-relaxed mb-6 line-clamp-3">
                                    {featured.summary || (featured.content ? featured.content.replace(/<[^>]*>?/gm, '').substring(0, 200) + '...' : '')}
                                </p>
                                <Link to={`/news/${featured.slug || featured.id}`} className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm group-hover:gap-3 transition-all">
                                    Read Full Story <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>
                    )}

                    {/* Grouped News Section */}
                    <div id="latest">
                        {sortedYears.length > 0 ? (
                            sortedYears.map(year => (
                                <div key={year} className="mb-16">
                                    <div className="flex items-center gap-4 mb-10">
                                        <h3 className="text-4xl font-black text-foreground font-montserrat uppercase tracking-tight">{year}</h3>
                                        <div className="h-1 bg-primary/20 flex-grow rounded-full"></div>
                                    </div>
                                    
                                    {Object.keys(groupedNews[year]).sort((a, b) => Number(b) - Number(a)).map(monthIndex => {
                                        const month = groupedNews[year][monthIndex];
                                        return (
                                            <div key={monthIndex} className="mb-12 last:mb-0">
                                                <h4 className="text-sm font-black text-primary/70 mb-6 uppercase tracking-[0.3em] flex items-center gap-3">
                                                    <span className="w-8 h-[2px] bg-primary/30"></span>
                                                    {month.name}
                                                </h4>
                                                
                                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                                    {month.items.map((item: any, i: number) => (
                                                        <motion.div
                                                            key={item.id}
                                                            initial={{ opacity: 0, y: 20 }}
                                                            whileInView={{ opacity: 1, y: 0 }}
                                                            viewport={{ once: true }}
                                                            transition={{ duration: 0.4, delay: 0.1 * i }}
                                                            className="group bg-card rounded-2xl shadow-lg border border-border/50 overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col"
                                                        >
                                                            <Link to={`/news/${item.slug || item.id}`} className="h-48 relative overflow-hidden block">
                                                                <OptimizedImage
                                                                    src={resolveImage(item.image)}
                                                                    alt={item.title}
                                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                                    containerClassName="w-full h-full"
                                                                />
                                                                <div className="absolute top-3 left-3">
                                                                    <span className="px-3 py-1 bg-card/90 backdrop-blur-sm text-primary text-xs font-bold uppercase tracking-wider rounded-lg">{item.category}</span>
                                                                </div>
                                                            </Link>
                                                            <div className="p-6 flex flex-col flex-grow">
                                                                <span className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">{formatDate(item.date || item.created_at)}</span>
                                                                <Link to={`/news/${item.slug || item.id}`}>
                                                                    <h4 className="text-xl font-bold font-montserrat mb-3 group-hover:text-primary transition-colors leading-snug text-foreground uppercase tracking-tight">
                                                                        {item.category === 'Announcement' && (item.title.toLowerCase().includes('important update') || item.title.toLowerCase().includes('announcement'))
                                                                            ? (item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(0, 80) + '...' : item.title)
                                                                            : item.title
                                                                        }
                                                                    </h4>
                                                                </Link>
                                                                <p className="text-foreground/70 text-sm line-clamp-3 mb-4 flex-grow">
                                                                    {item.summary || (item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(0, 120) + '...' : '')}
                                                                </p>
                                                                <Link to={`/news/${item.slug || item.id}`} className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                                                                    Read More <ArrowRight className="w-4 h-4" />
                                                                </Link>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-border/50">
                                <p className="text-muted-foreground font-bold uppercase tracking-widest">No additional news articles available</p>
                            </div>
                        )}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 mt-4">
                        {/* Upcoming Events */}
                        <div id="events">
                            <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                                <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">Upcoming Events</h3>
                            </div>
                            <div className="space-y-4">
                                {upcomingEvents.length > 0 ? upcomingEvents.map((item) => {
                                    const dateInfo = formatShortDate(item.date || item.created_at);
                                    return (
                                        <Link 
                                            key={item.id}
                                            to={`/news/${item.slug || item.id}`}
                                            className="group bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-start md:items-center gap-6 cursor-pointer block"
                                        >
                                            <div className="bg-primary/10 text-primary font-bold rounded-xl py-3 px-4 text-center min-w-[80px] shadow-inner flex-shrink-0">
                                                <span className="block text-2xl font-black">{dateInfo.day}</span>
                                                <span className="block text-xs uppercase tracking-widest mt-1">{dateInfo.month}</span>
                                            </div>
                                            
                                            {item.image && (
                                                <div className="w-full md:w-24 h-32 md:h-20 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                                                    <OptimizedImage 
                                                        src={resolveImage(item.image)} 
                                                        alt={item.title} 
                                                        className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                                                    />
                                                </div>
                                            )}

                                            <div className="flex-1">
                                                <h4 className="text-lg font-bold font-montserrat text-foreground group-hover:text-primary transition-colors leading-snug uppercase tracking-tight">
                                                    {item.title}
                                                </h4>
                                                <p className="text-muted-foreground text-sm mt-2 flex items-center gap-2 font-semibold"><MapPin className="w-4 h-4 text-primary" /> {item.category}</p>
                                            </div>
                                        </Link>
                                    );
                                }) : (
                                    <div className="p-8 text-center text-muted-foreground font-bold uppercase tracking-widest bg-muted/20 rounded-2xl border border-dashed border-border">
                                        No upcoming events scheduled
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Publications & Press Releases */}
                        <div id="publications">
                            <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-4">
                                <h3 className="text-2xl font-black text-foreground font-montserrat uppercase">Publications & Reports</h3>
                            </div>
                            <div className="space-y-4">
                                {publications.map((pub) => (
                                    <a 
                                        key={pub.id}
                                        href={resolveImage(pub.file_path)} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="group bg-card rounded-2xl p-6 border border-border/50 shadow-sm hover:shadow-lg transition-all flex items-center justify-between cursor-pointer block"
                                    >
                                        <div className="flex items-center gap-5">
                                            <div className="bg-safari-gold/20 text-[#a37c00] p-4 rounded-xl shadow-inner"><FileText className="w-7 h-7" /></div>
                                            <div>
                                                <h4 className="font-bold font-montserrat text-foreground group-hover:text-primary transition-colors leading-snug pr-4 uppercase tracking-tight">
                                                    {pub.title}
                                                </h4>
                                                <p className="text-muted-foreground text-sm mt-2">{pub.category} • PDF</p>
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-full bg-muted group-hover:bg-primary group-hover:text-white transition-colors">
                                            <Download className="w-5 h-5" />
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default News;
