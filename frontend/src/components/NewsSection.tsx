import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { api, getFileUrl } from "../api";

interface NewsSectionProps {
  news?: any[];
}

const NewsSection = ({ news: propNews }: NewsSectionProps) => {
  const [news, setNews] = useState<any[]>(propNews || []);
  const [loading, setLoading] = useState(!propNews);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        let newsData = [];
        let announcementData = [];

        // If propNews is provided, use it, otherwise fetch
        if (propNews && propNews.length > 0) {
          newsData = propNews.filter((item: any) => item.category !== 'Upcoming');
        } else {
          const newsRes = await api.getLatestNews();
          newsData = newsRes.data.filter((item: any) => item.category !== 'Upcoming');
        }

        // Always try to fetch announcements to combine
        try {
          const announcementsRes = await api.getAnnouncements();
          announcementData = announcementsRes.data.map((item: any) => ({
            ...item,
            category: item.type || 'Announcement',
            image: item.image_path,
            slug: `ann-${item.id}`
          }));
        } catch (annErr) {
          console.error("Error fetching announcements:", annErr);
        }
        
        // Combine and sort by date descending
        const combined = [...newsData, ...announcementData]
          .sort((a, b) => new Date(b.created_at || b.date).getTime() - new Date(a.created_at || a.date).getTime())
          .slice(0, 3);
          
        setNews(combined);
      } catch (err) {
        console.error("Error fetching homepage news/announcements:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [propNews]);

  const resolveImage = (img?: string) => {
    if (!img) return "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800";
    return getFileUrl(img);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <section id="news" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-safari-gold/5 blur-[100px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6"
        >
          <div className="max-w-xl">
            <span className="text-safari-gold font-black text-xs uppercase tracking-[0.3em] block mb-4 italic">Latest Bulletins</span>
            <h2 className="text-4xl md:text-5xl font-black text-foreground uppercase tracking-tight font-montserrat leading-tight">
              Stay <span className="text-safari-gold">Updated</span>
            </h2>
          </div>
          <Link to="/news" className="group inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs hover:text-black transition-colors">
            View all news <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
 
        <div className="grid md:grid-cols-3 gap-10">
          {!loading && news.length === 0 ? (
            <div className="col-span-full py-20 text-center bg-card rounded-[2rem] border border-white/10 shadow-sm">
              <p className="text-muted-foreground font-black uppercase tracking-widest text-sm">No recent bulletins available at this time.</p>
            </div>
          ) : (
            news.map((item, i) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group flex flex-col h-full bg-card rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-white/10"
              >
                <Link to={`/news/${item.slug || item.id}`} className="block relative overflow-hidden aspect-[16/10]">
                  <img
                    src={resolveImage(item.image)}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-safari-gold text-white text-[10px] font-black uppercase tracking-[0.1em] shadow-xl backdrop-blur-md">
                    {item.category}
                  </span>
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-6 py-2 bg-card text-foreground border border-white/10 text-[10px] font-black uppercase tracking-widest rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      Read Report
                    </span>
                  </div>
                </Link>
                
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 text-muted-foreground font-black text-[10px] uppercase tracking-[0.15em] mb-6">
                    <Calendar className="w-4 h-4 text-safari-gold" />
                    {formatDate(item.date || item.created_at)}
                  </div>
                  
                  <Link to={`/news/${item.slug || item.id}`}>
                    <h3 className="text-2xl font-black text-foreground mb-4 line-clamp-3 leading-tight group-hover:text-primary transition-colors font-montserrat uppercase tracking-tight">
                      {item.category === 'Announcement' && (item.title?.toLowerCase().includes('important update') || item.title?.toLowerCase().includes('announcement'))
                        ? (item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(0, 80) + '...' : item.title)
                        : item.title || 'Official Update'
                      }
                    </h3>
                  </Link>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-8 line-clamp-2 md:line-clamp-3 font-medium">
                    {item.category === 'Announcement' && (item.title?.toLowerCase().includes('important update') || item.title?.toLowerCase().includes('announcement'))
                      ? (item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(80, 230) + (item.content.length > 230 ? '...' : '') : '')
                      : (item.content ? item.content.replace(/<[^>]*>?/gm, '').substring(0, 150) + (item.content.length > 150 ? '...' : '') : '')
                    }
                  </p>
                  
                  <Link to={`/news/${item.slug || item.id}`} className="mt-auto inline-flex items-center gap-2 text-primary font-black uppercase tracking-widest text-[10px] group/link">
                    Read Full Information <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
